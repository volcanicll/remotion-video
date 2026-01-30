import React from "react";
import { Img, Video, Audio } from "remotion";
import { getAssetUrl } from "../utils/assets";

interface UserMediaBaseProps {
  src: string;
  style?: React.CSSProperties;
  className?: string;
  volume?: number;
}

export const UserImage: React.FC<Omit<UserMediaBaseProps, "volume">> = ({
  src,
  style,
  className,
}) => {
  return <Img src={getAssetUrl(src)} style={style} className={className} />;
};

export const UserVideo: React.FC<UserMediaBaseProps> = ({
  src,
  style,
  className,
  volume = 1,
}) => {
  return (
    <Video
      src={getAssetUrl(src)}
      style={style}
      className={className}
      volume={volume}
    />
  );
};

export const UserAudio: React.FC<
  Omit<UserMediaBaseProps, "style" | "className">
> = ({ src, volume = 1 }) => {
  return <Audio src={getAssetUrl(src)} volume={volume} />;
};
