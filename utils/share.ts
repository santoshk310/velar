import { Linking } from 'react-native';
import { SHARE_MESSAGE } from '../config/app';

export const shareViaWhatsApp = async () => {
  try {
    const whatsappUrl = `whatsapp://send?text=${encodeURIComponent(SHARE_MESSAGE)}`;
    await Linking.openURL(whatsappUrl);
  } catch (error) {
    console.error('Error sharing via WhatsApp:', error);
  }
};

export const openSupport = (username?: string, phone?: string) => {
  const message = `Hi, I need support for my account my username is ${username} and phone is ${phone}`;
  const adminPhone = '9122565985'; // Replace with actual admin number

  try {
    const whatsappUrl = `whatsapp://send?phone=${adminPhone}&text=${encodeURIComponent(message)}`;
    Linking.openURL(whatsappUrl);
  } catch (error) {
    console.error('Error opening WhatsApp:', error);
  }
};
