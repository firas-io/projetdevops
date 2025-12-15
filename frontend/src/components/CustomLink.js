// src/components/CustomLink.js
import { Link as RouterLink } from 'react-router-dom';

const CustomLink = ({ children, ...props }) => (
  <RouterLink {...props}>{children}</RouterLink>
);

export default CustomLink;