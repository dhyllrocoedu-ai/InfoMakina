import { ScreenHeader } from '@/components/ScreenHeader';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { getPost, updatePost, uploadPostImages } from '@/lib/social';
import { POST_CATEGORIES, type Post, type PostCategory } from '@/types/social';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EditPostScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [newImages, setNewImages] = useState<string[]>([]);
  const [removedImages, setRemovedImages] = useState<string[]>([]);
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState<PostCategory>('other');
  const [gear, setGear] = useState('');
  const [locationName, setLocationName] = useState('');
  const [tags, setTags] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    getPost(id)
      .then((p) => {
        if (!p) {
          Alert.alert('Error', 'Post not found.');
          router.back();
          return;
        }

        // Check if user owns this post
        if (p.authorUid !== user?.uid) {
          Alert.alert('Error', 'You can only edit your own posts.');
          router.back();
          return;
        }

        setPost(p);
        setImages(p.images || []);
        setCaption(p.caption || '');
        setCategory(p.category || 'other');
        setGear(p.gear || '');
        setLocationName(p.locationName || '');
        setTags((p.tags || []).join(', '));
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load post:', error);
        Alert.alert('Error', 'Failed to load post.');
        router.back();
      });
  }, [id, user?.uid]);

  async function handlePickImages() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Please allow access to your photos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: 10,
      quality: 0.8,
    });

    if (result.canceled || !result.assets.length) return;

    const uris = result.assets.map((asset) => asset.uri);
    setNewImages((prev) => [...prev, ...uris].slice(0, 10 - images.length));
  }

  async function handleTakePhoto() {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Please allow camera access.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (result.canceled || !result.assets[0]) return;

    setNewImages((prev) => [...prev, result.assets[0].uri].slice(0, 10 - images.length));
  }

  function handleRemoveExistingImage(index: number) {
    const removed = images[index];
    setImages((prev) => prev.filter((_, i) => i !== index));
    setRemovedImages((prev) => [...prev, removed]);
  }

  function handleRemoveNewImage(index: number) {
    setNewImages((prev) => prev.filter((_, i) => i !== index));
  }

  function handlePhotoAction() {
    const remainingSlots = 10 - images.length - newImages.length;
    if (remainingSlots <= 0) {
      Alert.alert('Limit Reached', 'You can only have up to 10 images per post.');
      return;
    }

    Alert.alert('Add Photos', 'Choose an option', [
      { text: 'Take Photo', onPress: handleTakePhoto },
      { text: 'Choose from Library', onPress: handlePickImages },
      { text: 'Cancel', style: 'cancel' },
    ]);
  }

  async function handleSave() {
    if (!post || !user) return;

    if (images.length === 0 && newImages.length === 0) {
      Alert.alert('Add Photos', 'Please add at least one photo to your post.');
      return;
    }

    if (!caption.trim()) {
      Alert.alert('Add Caption', 'Please add a caption to your post.');
      return;
    }

    setSaving(true);
    setUploadProgress(0);

    try {
      // Upload new images if any
      let uploadedUrls: string[] = [];
      if (newImages.length > 0) {
        uploadedUrls = await uploadPostImages(newImages, post.id, (progress) => {
          setUploadProgress(progress.progress * 0.5); // First 50% for upload
        });
      }

      // Combine existing and new images
      const finalImages = [...images, ...uploadedUrls];

      // Update post
      await updatePost(post.id, {
        images: finalImages,
        caption: caption.trim(),
        tags: tags
          .split(',')
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean),
        category,
        ...(gear.trim() ? { gear: gear.trim() } : { gear: undefined }),
        ...(locationName.trim() ? { locationName: locationName.trim() } : { locationName: undefined }),
      });

      setUploadProgress(100);

      Alert.alert('Success', 'Your post has been updated!', [
        {
          text: 'View Post',
          onPress: () => router.replace(`/post/${post.id}` as any),
        },
        {
          text: 'Back',
          onPress: () => router.back(),
        },
      ]);
    } catch (error: any) {
      console.error('Failed to update post:', error);
      Alert.alert('Error', error.message || 'Failed to update post. Please try again.');
    } finally {
      setSaving(false);
      setUploadProgress(0);
    }
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScreenHeader title="Edit Post" showBack onBackPress={() => router.back()} />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (!post) return null;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScreenHeader
          title="Edit Post"
          showBack
          onBackPress={() => router.back()}
          rightAction={
            <Pressable
              style={[styles.saveButton, saving && styles.saveButtonDisabled]}
              onPress={handleSave}
              disabled={saving}
            >
              {saving ? (
                <ActivityIndicator size="small" color="#FFF" />
              ) : (
                <Text style={styles.saveButtonText}>Save</Text>
              )}
            </Pressable>
          }
        />

        <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            {/* Image Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Photos</Text>

              <View style={styles.imageGrid}>
                {/* Existing images */}
                {images.map((uri, index) => (
                  <View key={`existing-${index}`} style={styles.imageItem}>
                    <Image source={{ uri }} style={styles.imageThumbnail} />
                    <Pressable
                      style={styles.removeButton}
                      onPress={() => handleRemoveExistingImage(index)}
                    >
                      <Ionicons name="close-circle" size={22} color="#FFF" />
                    </Pressable>
                  </View>
                ))}

                {/* New images to upload */}
                {newImages.map((uri, index) => (
                  <View key={`new-${index}`} style={[styles.imageItem, styles.newImageItem]}>
                    <Image source={{ uri }} style={styles.imageThumbnail} />
                    <Pressable
                      style={styles.removeButton}
                      onPress={() => handleRemoveNewImage(index)}
                    >
                      <Ionicons name="close-circle" size={22} color="#FFF" />
                    </Pressable>
                    <View style={styles.newImageBadge}>
                      <Text style={styles.newImageBadgeText}>New</Text>
                    </View>
                  </View>
                ))}

                {/* Add more button */}
                {images.length + newImages.length < 10 && (
                  <Pressable style={styles.addImageButton} onPress={handlePhotoAction}>
                    <Ionicons name="add-circle-outline" size={40} color={colors.primary} />
                    <Text style={styles.addImageText}>
                      Add More ({10 - images.length - newImages.length})
                    </Text>
                  </Pressable>
                )}
              </View>
            </View>

            {/* Upload Progress */}
            {saving && (
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${uploadProgress}%` }]} />
                </View>
                <Text style={styles.progressText}>
                  {uploadProgress < 100 ? 'Saving...' : 'Done!'} {Math.round(uploadProgress)}%
                </Text>
              </View>
            )}

            {/* Caption */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Caption</Text>
              <TextInput
                style={styles.captionInput}
                value={caption}
                onChangeText={setCaption}
                placeholder="Write a caption about your shot..."
                placeholderTextColor={colors.textMuted}
                multiline
                maxLength={2200}
                textAlignVertical="top"
              />
              <Text style={styles.charCount}>{caption.length}/2200</Text>
            </View>

            {/* Category */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Category</Text>
              <Pressable
                style={styles.categoryButton}
                onPress={() => setShowCategoryPicker(!showCategoryPicker)}
              >
                <Ionicons
                  name={(POST_CATEGORIES.find((c) => c.value === category)?.icon || 'images') as keyof typeof Ionicons.glyphMap}
                  size={20}
                  color={colors.primary}
                />
                <Text style={styles.categoryButtonText}>
                  {POST_CATEGORIES.find((c) => c.value === category)?.label || 'Select Category'}
                </Text>
                <Ionicons name="chevron-down" size={16} color={colors.textMuted} />
              </Pressable>

              {showCategoryPicker && (
                <View style={styles.categoryPicker}>
                  {POST_CATEGORIES.map((cat) => (
                    <Pressable
                      key={cat.value}
                      style={[
                        styles.categoryOption,
                        category === cat.value && styles.categoryOptionActive,
                      ]}
                      onPress={() => {
                        setCategory(cat.value);
                        setShowCategoryPicker(false);
                      }}
                    >
                      <Ionicons
                        name={cat.icon as keyof typeof Ionicons.glyphMap}
                        size={18}
                        color={category === cat.value ? '#FFF' : colors.textSecondary}
                      />
                      <Text
                        style={[
                          styles.categoryOptionText,
                          category === cat.value && styles.categoryOptionTextActive,
                        ]}
                      >
                        {cat.label}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              )}
            </View>

            {/* Gear */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Camera Gear (Optional)</Text>
              <TextInput
                style={styles.textInput}
                value={gear}
                onChangeText={setGear}
                placeholder="e.g., Sony A7III, 50mm f/1.2, Canon R5"
                placeholderTextColor={colors.textMuted}
              />
            </View>

            {/* Location */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Location (Optional)</Text>
              <TextInput
                style={styles.textInput}
                value={locationName}
                onChangeText={setLocationName}
                placeholder="e.g., Manila Airport Perimeter, Sunset Blvd"
                placeholderTextColor={colors.textMuted}
              />
            </View>

            {/* Tags */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Tags (Optional)</Text>
              <TextInput
                style={styles.textInput}
                value={tags}
                onChangeText={setTags}
                placeholder="Separate tags with commas (e.g., aviation, sunset, spotting)"
                placeholderTextColor={colors.textMuted}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  keyboardView: { flex: 1 },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl * 3,
  },

  // Loading
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Save Button
  saveButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
  },
  saveButtonDisabled: {
    opacity: 0.5,
  },
  saveButtonText: {
    ...typography.label,
    color: '#FFF',
    fontWeight: '600',
  },

  // Section
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.label,
    color: colors.text,
    fontWeight: '600',
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  // Image Grid
  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  imageItem: {
    position: 'relative',
    width: '30%',
    aspectRatio: 1,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  newImageItem: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  imageThumbnail: {
    width: '100%',
    height: '100%',
  },
  removeButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 11,
  },
  newImageBadge: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    backgroundColor: colors.primary,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  newImageBadgeText: {
    ...typography.caption,
    color: '#FFF',
    fontSize: 9,
    fontWeight: '700',
  },
  addImageButton: {
    width: '30%',
    aspectRatio: 1,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.primary + '40',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  addImageText: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '600',
  },

  // Progress
  progressContainer: {
    marginBottom: spacing.lg,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  progressText: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.xs,
    textAlign: 'center',
  },

  // Caption Input
  captionInput: {
    ...typography.body,
    color: colors.text,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    minHeight: 100,
  },
  charCount: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'right',
    marginTop: spacing.xs,
  },

  // Category
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  categoryButtonText: {
    ...typography.body,
    color: colors.text,
    flex: 1,
  },
  categoryPicker: {
    marginTop: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  categoryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceElevated,
  },
  categoryOptionActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryOptionText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  categoryOptionTextActive: {
    color: '#FFF',
  },

  // Text Input
  textInput: {
    ...typography.body,
    color: colors.text,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
});