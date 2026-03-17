import styled from 'styled-components';

interface AvatarProps {
  $size?: number;
}

const Avatar = styled.img<AvatarProps>`
  width: ${({ $size = 32 }) => $size}px;
  height: ${({ $size = 32 }) => $size}px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
`;

export default Avatar;
