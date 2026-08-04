export type TargetPlatform = 'ios' | 'android' | 'dual';
export type DeviceModel = 'iphone16pro' | 'pixel9pro';
export type ViewMode = 'preview' | 'code' | 'guide';

export interface FlutterFile {
  path: string;
  name: string;
  language: 'dart' | 'yaml' | 'xml' | 'plist' | 'markdown' | 'groovy';
  category: 'main' | 'screens' | 'widgets' | 'models' | 'services' | 'ios' | 'android' | 'config';
  content: string;
}

export interface FlutterTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  iconName: string;
  accentColor: string;
  files: FlutterFile[];
  initialRoute: string;
  features: string[];
}

export interface AppDeviceState {
  platform: TargetPlatform;
  deviceModel: DeviceModel;
  orientation: 'portrait' | 'landscape';
  isDarkMode: boolean;
  showDeviceFrame: boolean;
  activeScreen: string;
  searchQuery: string;
}
