// src/components/ui/Icon.tsx
//componente de íconos reutilizables
import React from "react";
import {
  Book,
  Home,
  BookOpen,
  ShoppingCart,
  Mail,
  Phone,
  MapPin,
  Settings,
  User,
  LogIn,
  UserPlus,
} from "react-feather";

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}
//selecciona y renderiza el ícono basado en el nombre proporcionado
const Icon: React.FC<IconProps> = ({ name, size = 24, className = "" }) => {
  const icons: { [key: string]: React.ComponentType<any> } = {
    book: Book,
    home: Home,
    bookOpen: BookOpen,
    shoppingCart: ShoppingCart,
    mail: Mail,
    phone: Phone,
    mapPin: MapPin,
    settings: Settings,
    user: User,
    logIn: LogIn,
    userPlus: UserPlus,
  };

  const IconComponent = icons[name];
  if (!IconComponent) return null;

  return <IconComponent size={size} className={className} />;
};

export default Icon;
