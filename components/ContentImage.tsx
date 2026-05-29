import { Image, type ImageContentFit, type ImageStyle } from 'expo-image';
import { useEffect, useState } from 'react';
import { StyleSheet, type StyleProp } from 'react-native';
import { DEFAULT_CONTENT_IMAGE } from '@/data/itemImages';

type ContentImageProps = {
  uri: string;
  style?: StyleProp<ImageStyle>;
  contentFit?: ImageContentFit;
};

export function ContentImage({ uri, style, contentFit = 'cover' }: ContentImageProps) {
  const [source, setSource] = useState(uri);

  useEffect(() => {
    setSource(uri);
  }, [uri]);

  return (
    <Image
      source={{ uri: source }}
      style={style}
      contentFit={contentFit}
      transition={200}
      cachePolicy="memory-disk"
      onError={() => {
        if (source !== DEFAULT_CONTENT_IMAGE) {
          setSource(DEFAULT_CONTENT_IMAGE);
        }
      }}
    />
  );
}

export const contentImageStyles = StyleSheet.create({
  fill: StyleSheet.absoluteFillObject,
});
