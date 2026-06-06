import { ChatBubble } from '@/components/ChatBubble';
import { ChatInput } from '@/components/ChatInput';
import { colors, spacing, typography } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { getFirestoreDb, sendMessage } from '@/lib/firestore';
import type { Chat, ChatMessage, ChatParticipantDetails } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ChatRoomScreen() {
  const { id: chatId } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();

  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const flatListRef = useRef<FlatList>(null);

  // Load chat details
  useEffect(() => {
    if (!chatId || !user?.uid) return;

    const db = getFirestoreDb();
    if (!db) return;

    const chatRef = doc(db, 'chats', chatId);
    const unsubscribe = onSnapshot(chatRef, (snap) => {
      if (snap.exists()) {
        setChat({ id: snap.id, ...snap.data() } as Chat);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [chatId, user?.uid]);

  // Load messages with real-time listener
  useEffect(() => {
    if (!chatId || !user?.uid) return;

    const db = getFirestoreDb();
    if (!db) return;

    const messagesRef = collection(db, `chats/${chatId}/messages`);
    const q = query(messagesRef, orderBy('timestamp', 'desc'));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const msgs: ChatMessage[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as ChatMessage[];
        setMessages(msgs);
      },
      (error) => {
        console.error('Error loading messages:', error);
      },
    );

    return () => unsubscribe();
  }, [chatId, user?.uid]);

  // Mark messages as read when entering chat
  useEffect(() => {
    if (!chatId || !user?.uid || messages.length === 0) return;

    const db = getFirestoreDb();
    if (!db) return;

    messages.forEach((msg) => {
      if (msg.senderUid !== user.uid && !msg.readBy.includes(user.uid)) {
        const msgRef = doc(db, `chats/${chatId}/messages/${msg.id}`);
        updateDoc(msgRef, {
          readBy: [...msg.readBy, user.uid],
        }).catch(() => {});
      }
    });
  }, [chatId, user?.uid, messages]);

  async function handleSend(text: string) {
    if (!chatId || !user?.uid || !text.trim()) return;

    setSending(true);
    try {
      await sendMessage(chatId, user.uid, text);
      // Scroll to bottom after sending
      setTimeout(() => {
        flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
      }, 100);
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setSending(false);
    }
  }

  function getOtherParticipantName(): string {
    if (!chat || !user?.uid) return 'Chat';
    if (chat.type === 'group') return chat.name;
    const other = chat.participantDetails?.find((p: ChatParticipantDetails) => p.uid !== user.uid);
    return other?.displayName || chat.name || 'Chat';
  }

  function getSenderName(uid: string): string {
    if (!chat) return '';
    const participant = chat.participantDetails?.find((p: ChatParticipantDetails) => p.uid === uid);
    return participant?.displayName || 'Unknown';
  }

  // Show timestamp separator for messages on different days
  function shouldShowTimestamp(index: number): boolean {
    if (index === messages.length - 1) return true;
    const current = messages[index];
    const next = messages[index + 1];
    if (!current || !next) return true;
    const currentDay = new Date(current.timestamp).toDateString();
    const nextDay = new Date(next.timestamp).toDateString();
    return currentDay !== nextDay;
  }

  if (!user) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </Pressable>
          <Text style={styles.headerTitle}>Sign in required</Text>
          <View style={styles.backButton} />
        </View>
      </SafeAreaView>
    );
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (!chat) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </Pressable>
          <Text style={styles.headerTitle}>Chat not found</Text>
          <View style={styles.backButton} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {getOtherParticipantName()}
          </Text>
          {chat.type === 'group' && (
            <Text style={styles.headerSubtitle}>
              {chat.participants.length} members
            </Text>
          )}
        </View>
        <View style={styles.backButton} />
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        inverted
        renderItem={({ item, index }) => (
          <ChatBubble
            message={item}
            isMine={item.senderUid === user.uid}
            showTimestamp={shouldShowTimestamp(index)}
            isGroup={chat.type === 'group'}
            senderName={getSenderName(item.senderUid)}
          />
        )}
        contentContainerStyle={styles.messagesList}
        ListEmptyComponent={
          <View style={styles.emptyMessages}>
            <Ionicons name="chatbubble-ellipses-outline" size={48} color={colors.textMuted} />
            <Text style={styles.emptyText}>No messages yet</Text>
            <Text style={styles.emptySubtext}>Send a message to start the conversation!</Text>
          </View>
        }
      />

      {/* Input */}
      <ChatInput onSend={handleSend} disabled={sending} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerInfo: {
    flex: 1,
    paddingHorizontal: spacing.sm,
  },
  headerTitle: {
    ...typography.subheading,
    color: colors.text,
  },
  headerSubtitle: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messagesList: {
    paddingVertical: spacing.sm,
  },
  emptyMessages: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl * 2,
    gap: spacing.sm,
  },
  emptyText: {
    ...typography.subheading,
    color: colors.textSecondary,
  },
  emptySubtext: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
  },
});