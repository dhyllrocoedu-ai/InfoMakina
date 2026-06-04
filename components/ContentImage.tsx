import { Image, type ImageContentFit, type ImageStyle } from 'expo-image';
import { StyleSheet, type StyleProp } from 'react-native';

type ContentImageProps = {
  uri: string | number;
  style?: StyleProp<ImageStyle>;
  contentFit?: ImageContentFit;
};

export function ContentImage({ uri, style, contentFit = 'cover' }: ContentImageProps) {
  // Local assets are numbers (from require()), remote URLs are strings
  const source = typeof uri === 'number' ? uri : { uri };

  return (
    <Image
      source={source}
      style={style}
      contentFit={contentFit}
      transition={200}
      cachePolicy="disk"
      allowDownscaling
    />
  );
}

export const contentImageStyles = StyleSheet.create({
  fill: StyleSheet.absoluteFillObject,
});
