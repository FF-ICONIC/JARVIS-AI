import { FlutterTemplate } from '../types/flutter';

export const FLUTTER_TEMPLATES: FlutterTemplate[] = [
  {
    id: 'responsive_catalog',
    name: 'Responsive Catalog & Navigation',
    category: 'Layout & Navigation',
    description: 'Responsive Flutter UI with Phone/Tablet & Portrait/Landscape layout adapters, list of items, and 2-screen Home <-> Details navigation for iOS & Android.',
    iconName: 'LayoutGrid',
    accentColor: '#02569B',
    initialRoute: 'home',
    features: [
      'MediaQuery & LayoutBuilder phone/tablet screen adapters',
      'Dynamic portrait & landscape orientation layouts',
      '2-Screen navigation (HomeScreen -> DetailsScreen -> Back)',
      'CupertinoPageRoute (iOS) & MaterialPageRoute (Android)',
      'Master-Detail split pane view on tablet / landscape screens'
    ],
    files: [
      {
        path: 'pubspec.yaml',
        name: 'pubspec.yaml',
        language: 'yaml',
        category: 'config',
        content: `name: flutter_responsive_catalog
description: "Responsive Flutter catalog layout with 2-screen navigation."
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.8
  google_fonts: ^6.2.1

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0

flutter:
  uses-material-design: true
`
      },
      {
        path: 'lib/main.dart',
        name: 'main.dart',
        language: 'dart',
        category: 'main',
        content: `import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart';
import 'screens/home_screen.dart';
import 'screens/details_screen.dart';
import 'models/catalog_item.dart';

void main() {
  runApp(const ResponsiveCatalogApp());
}

class ResponsiveCatalogApp extends StatefulWidget {
  const ResponsiveCatalogApp({super.key});

  @override
  State<ResponsiveCatalogApp> createState() => _ResponsiveCatalogAppState();
}

class _ResponsiveCatalogAppState extends State<ResponsiveCatalogApp> {
  bool _isCupertino = true; // Toggle between iOS Cupertino & Android Material 3
  bool _isDarkMode = false;

  @override
  Widget build(BuildContext context) {
    if (_isCupertino) {
      return CupertinoApp(
        title: 'Flutter Responsive Catalog',
        theme: CupertinoThemeData(
          brightness: _isDarkMode ? Brightness.dark : Brightness.light,
          primaryColor: const Color(0xFF02569B),
        ),
        home: HomeScreen(
          isCupertino: true,
          onTogglePlatform: () => setState(() => _isCupertino = !_isCupertino),
        ),
        routes: {
          '/details': (context) {
            final item = ModalRoute.of(context)!.settings.arguments as CatalogItem;
            return DetailsScreen(item: item, isCupertino: true);
          },
        },
        debugShowCheckedModeBanner: false,
      );
    }

    return MaterialApp(
      title: 'Flutter Responsive Catalog',
      themeMode: _isDarkMode ? ThemeMode.dark : ThemeMode.light,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF02569B),
          brightness: Brightness.light,
        ),
      ),
      darkTheme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF02569B),
          brightness: Brightness.dark,
        ),
      ),
      home: HomeScreen(
        isCupertino: false,
        onTogglePlatform: () => setState(() => _isCupertino = !_isCupertino),
      ),
      routes: {
        '/details': (context) {
          final item = ModalRoute.of(context)!.settings.arguments as CatalogItem;
          return DetailsScreen(item: item, isCupertino: false);
        },
      },
      debugShowCheckedModeBanner: false,
    );
  }
}
`
      },
      {
        path: 'lib/models/catalog_item.dart',
        name: 'catalog_item.dart',
        language: 'dart',
        category: 'models',
        content: `class CatalogItem {
  final String id;
  final String title;
  final String category;
  final String description;
  final double price;
  final double rating;
  final String badgeText;
  final List<String> highlights;

  const CatalogItem({
    required this.id,
    required this.title,
    required this.category,
    required this.description,
    required this.price,
    required this.rating,
    required this.badgeText,
    required this.highlights,
  });
}

final List<CatalogItem> sampleCatalogItems = [
  const CatalogItem(
    id: 'item_1',
    title: 'Flutter Cross-Platform Engine',
    category: 'Framework & Core',
    description: 'High-performance reactive UI framework compiling directly to native ARM code on iOS and Android with Skia & Impeller rendering.',
    price: 299.99,
    rating: 4.9,
    badgeText: 'Featured',
    highlights: [
      'Sub-millisecond 120 FPS frame rate rendering',
      'Hot Reload stateful development cycle',
      'Cupertino iOS & Material 3 Android widget sets'
    ],
  ),
  const CatalogItem(
    id: 'item_2',
    title: 'Cupertino Navigation Controller',
    category: 'iOS Widgets',
    description: 'Authentic iOS page route transitions, navigation bars, and swipe-to-back interactive gesture controllers.',
    price: 149.50,
    rating: 4.8,
    badgeText: 'iOS Native',
    highlights: [
      'Native iOS parallax slide-in page transition',
      'Blur effect translucent top navigation bar',
      'Automatic dark mode brightness adaptation'
    ],
  ),
  const CatalogItem(
    id: 'item_3',
    title: 'Material 3 Adaptive Layout Builder',
    category: 'Android & Multi-Device',
    description: 'Dynamic breakpoint helper calculating phone vs tablet viewports and reflowing items into responsive master-detail panes.',
    price: 189.00,
    rating: 4.95,
    badgeText: 'Adaptive',
    highlights: [
      'MediaQuery orientation detection (Portrait/Landscape)',
      'Multi-column grid reflow for tablet screens',
      'Material 3 dynamic color scheme seeding'
    ],
  ),
  const CatalogItem(
    id: 'item_4',
    title: 'Provider & Riverpod State Store',
    category: 'State Management',
    description: 'Reactive state management model broadcasting granular updates to responsive screen widgets without full re-renders.',
    price: 99.00,
    rating: 4.7,
    badgeText: 'Architecture',
    highlights: [
      'ChangeNotifier state notification pattern',
      'Scoped widget rebuilding optimization',
      'Unit testing mocking capabilities'
    ],
  ),
];
`
      },
      {
        path: 'lib/screens/home_screen.dart',
        name: 'home_screen.dart',
        language: 'dart',
        category: 'screens',
        content: `import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart';
import '../models/catalog_item.dart';
import '../widgets/responsive_layout.dart';
import 'details_screen.dart';

class HomeScreen extends StatefulWidget {
  final bool isCupertino;
  final VoidCallback onTogglePlatform;

  const HomeScreen({
    super.key,
    required this.isCupertino,
    required this.onTogglePlatform,
  });

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  CatalogItem? _selectedTabletItem;

  @override
  void initState() {
    super.initState();
    _selectedTabletItem = sampleCatalogItems.first;
  }

  void _navigateToDetails(BuildContext context, CatalogItem item) {
    if (widget.isCupertino) {
      Navigator.push(
        context,
        CupertinoPageRoute(
          builder: (context) => DetailsScreen(item: item, isCupertino: true),
        ),
      );
    } else {
      Navigator.push(
        context,
        MaterialPageRoute(
          builder: (context) => DetailsScreen(item: item, isCupertino: false),
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return ResponsiveLayout(
      builder: (context, isTablet, isLandscape) {
        final titleWidget = Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Flutter Responsive Catalog',
              style: TextStyle(fontWeight: FontWeight.bold, fontSize: 18),
            ),
            Text(
              '\${isTablet ? "Tablet View" : "Phone View"} • \${isLandscape ? "Landscape" : "Portrait"}',
              style: const TextStyle(fontSize: 11, color: Colors.grey),
            ),
          ],
        );

        // Body Content depending on Phone vs Tablet / Landscape
        Widget bodyContent;

        if (isTablet || isLandscape) {
          // Master-Detail Split Layout for Tablet / Landscape
          bodyContent = Row(
            children: [
              // Left Master List
              SizedBox(
                width: isTablet ? 340 : 280,
                child: _buildItemList(
                  context: context,
                  isTablet: true,
                  selectedItem: _selectedTabletItem,
                  onSelect: (item) {
                    setState(() => _selectedTabletItem = item);
                  },
                ),
              ),
              const VerticalDivider(width: 1),
              // Right Details Pane
              Expanded(
                child: _selectedTabletItem != null
                    ? DetailsScreenContent(
                        item: _selectedTabletItem!,
                        isCupertino: widget.isCupertino,
                        isEmbedded: true,
                      )
                    : const Center(child: Text('Select an item to view details')),
              ),
            ],
          );
        } else {
          // Standard Single Column List for Phone Portrait
          bodyContent = Column(
            children: [
              // Navigation Banner Button
              Container(
                margin: const EdgeInsets.all(12),
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: const Color(0xFF02569B).withOpacity(0.08),
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: const Color(0xFF02569B).withOpacity(0.2)),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.touch_app, color: Color(0xFF02569B)),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: const [
                          Text(
                            '2-Screen Navigation Test',
                            style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
                          ),
                          Text(
                            'Tap any item or button below to navigate to Details Screen.',
                            style: TextStyle(fontSize: 11, color: Colors.grey),
                          ),
                        ],
                      ),
                    ),
                    ElevatedButton(
                      style: ElevatedButton.styleFrom(
                        backgroundColor: const Color(0xFF02569B),
                        foregroundColor: Colors.white,
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                      ),
                      onPressed: () => _navigateToDetails(context, sampleCatalogItems.first),
                      child: const Text('Open Details', style: TextStyle(fontSize: 11)),
                    ),
                  ],
                ),
              ),

              // Item List
              Expanded(
                child: _buildItemList(
                  context: context,
                  isTablet: false,
                  selectedItem: null,
                  onSelect: (item) => _navigateToDetails(context, item),
                ),
              ),
            ],
          );
        }

        if (widget.isCupertino) {
          return CupertinoPageScaffold(
            navigationBar: CupertinoNavigationBar(
              middle: titleWidget,
              trailing: CupertinoButton(
                padding: EdgeInsets.zero,
                onPressed: widget.onTogglePlatform,
                child: const Text('Android UI', style: TextStyle(fontSize: 12)),
              ),
            ),
            child: SafeArea(child: bodyContent),
          );
        }

        return Scaffold(
          appBar: AppBar(
            title: titleWidget,
            actions: [
              TextButton.icon(
                onPressed: widget.onTogglePlatform,
                icon: const Icon(Icons.phone_iphone, size: 16),
                label: const Text('iOS UI', style: TextStyle(fontSize: 12)),
              ),
            ],
          ),
          body: bodyContent,
        );
      },
    );
  }

  Widget _buildItemList({
    required BuildContext context,
    required bool isTablet,
    required CatalogItem? selectedItem,
    required ValueChanged<CatalogItem> onSelect,
  }) {
    return ListView.builder(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      itemCount: sampleCatalogItems.length,
      itemBuilder: (context, index) {
        final item = sampleCatalogItems[index];
        final isSelected = isTablet && selectedItem?.id == item.id;

        return Card(
          elevation: isSelected ? 2 : 0,
          color: isSelected ? const Color(0xFF02569B).withOpacity(0.1) : null,
          margin: const EdgeInsets.only(bottom: 8),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
            side: BorderSide(
              color: isSelected
                  ? const Color(0xFF02569B)
                  : Colors.grey.withOpacity(0.2),
            ),
          ),
          child: ListTile(
            contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
            leading: CircleAvatar(
              backgroundColor: const Color(0xFF02569B).withOpacity(0.1),
              child: Text(
                '0\${index + 1}',
                style: const TextStyle(
                  color: Color(0xFF02569B),
                  fontWeight: FontWeight.bold,
                  fontSize: 12,
                ),
              ),
            ),
            title: Text(
              item.title,
              style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
            ),
            subtitle: Text(
              '\${item.category} • ★ \${item.rating}',
              style: const TextStyle(fontSize: 11, color: Colors.grey),
            ),
            trailing: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                Text(
                  '\$\${item.price}',
                  style: const TextStyle(
                    fontWeight: FontWeight.bold,
                    color: Color(0xFF02569B),
                    fontSize: 12,
                  ),
                ),
                const Icon(Icons.chevron_right, size: 16, color: Colors.grey),
              ],
            ),
            onTap: () => onSelect(item),
          ),
        );
      },
    );
  }
}
`
      },
      {
        path: 'lib/screens/details_screen.dart',
        name: 'details_screen.dart',
        language: 'dart',
        category: 'screens',
        content: `import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart';
import '../models/catalog_item.dart';

class DetailsScreen extends StatelessWidget {
  final CatalogItem item;
  final bool isCupertino;

  const DetailsScreen({
    super.key,
    required this.item,
    required this.isCupertino,
  });

  @override
  Widget build(BuildContext context) {
    if (isCupertino) {
      return CupertinoPageScaffold(
        navigationBar: CupertinoNavigationBar(
          middle: Text(item.title),
          leading: CupertinoButton(
            padding: EdgeInsets.zero,
            onPressed: () => Navigator.pop(context),
            child: const Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(CupertinoIcons.back),
                Text('Home'),
              ],
            ),
          ),
        ),
        child: SafeArea(
          child: DetailsScreenContent(
            item: item,
            isCupertino: true,
            isEmbedded: false,
          ),
        ),
      );
    }

    return Scaffold(
      appBar: AppBar(
        title: Text(item.title),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back),
          onPressed: () => Navigator.pop(context),
          tooltip: 'Back to Home Screen',
        ),
      ),
      body: DetailsScreenContent(
        item: item,
        isCupertino: false,
        isEmbedded: false,
      ),
    );
  }
}

class DetailsScreenContent extends StatelessWidget {
  final CatalogItem item;
  final bool isCupertino;
  final bool isEmbedded;

  const DetailsScreenContent({
    super.key,
    required this.item,
    required this.isCupertino,
    required this.isEmbedded,
  });

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [Color(0xFF02569B), Color(0xFF01579B), Color(0xFF0D47A1)],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(16),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(
                    color: Colors.white.withOpacity(0.2),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    item.badgeText,
                    style: const TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.bold),
                  ),
                ),
                const SizedBox(height: 12),
                Text(
                  item.title,
                  style: const TextStyle(color: Colors.white, fontSize: 22, fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 6),
                Text(
                  item.category,
                  style: const TextStyle(color: Colors.white70, fontSize: 13),
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),

          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                children: [
                  const Icon(Icons.star, color: Colors.amber, size: 20),
                  const SizedBox(width: 4),
                  Text(
                    '\${item.rating} / 5.0',
                    style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 15),
                  ),
                ],
              ),
              Text(
                '\$\${item.price}',
                style: const TextStyle(
                  fontSize: 22,
                  fontWeight: FontWeight.bold,
                  color: Color(0xFF02569B),
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),

          const Text(
            'Overview',
            style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 6),
          Text(
            item.description,
            style: const TextStyle(fontSize: 13, height: 1.5, color: Colors.grey),
          ),
          const SizedBox(height: 20),

          const Text(
            'Key Highlights',
            style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 10),
          ...item.highlights.map(
            (h) => Padding(
              padding: const EdgeInsets.only(bottom: 8.0),
              child: Row(
                children: [
                  const Icon(Icons.check_circle, color: Color(0xFF02569B), size: 18),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(
                      h,
                      style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w500),
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 24),

          if (!isEmbedded)
            SizedBox(
              width: double.infinity,
              height: 48,
              child: isCupertino
                  ? CupertinoButton.filled(
                      borderRadius: BorderRadius.circular(12),
                      onPressed: () => Navigator.pop(context),
                      child: const Text('Back to Home Screen'),
                    )
                  : ElevatedButton.icon(
                      style: ElevatedButton.styleFrom(
                        backgroundColor: const Color(0xFF02569B),
                        foregroundColor: Colors.white,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(12),
                        ),
                      ),
                      icon: const Icon(Icons.arrow_back),
                      label: const Text('Back to Home Screen'),
                      onPressed: () => Navigator.pop(context),
                    ),
            ),
        ],
      ),
    );
  }
}
`
      },
      {
        path: 'lib/widgets/responsive_layout.dart',
        name: 'responsive_layout.dart',
        language: 'dart',
        category: 'widgets',
        content: `import 'package:flutter/material.dart';

typedef ResponsiveWidgetBuilder = Widget Function(
  BuildContext context,
  bool isTablet,
  bool isLandscape,
);

class ResponsiveLayout extends StatelessWidget {
  final ResponsiveWidgetBuilder builder;

  const ResponsiveLayout({
    super.key,
    required this.builder,
  });

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        final orientation = MediaQuery.of(context).orientation;
        final isLandscape = orientation == Orientation.landscape;

        final isTablet = constraints.maxWidth >= 600 || MediaQuery.of(context).size.shortestSide >= 600;

        return builder(context, isTablet, isLandscape);
      },
    );
  }
}
`
      },
      {
        path: 'ios/Runner/Info.plist',
        name: 'Info.plist',
        language: 'plist',
        category: 'ios',
        content: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>CFBundleDevelopmentRegion</key>
	<string>$(DEVELOPMENT_LANGUAGE)</string>
	<key>CFBundleDisplayName</key>
	<string>Flutter Responsive Catalog</string>
	<key>CFBundleExecutable</key>
	<string>$(EXECUTABLE_NAME)</string>
	<key>CFBundleIdentifier</key>
	<string>com.example.responsivedemo</string>
	<key>CFBundleInfoDictionaryVersion</key>
	<string>6.0</string>
	<key>CFBundleName</key>
	<string>responsive_catalog</string>
	<key>CFBundlePackageType</key>
	<string>APPL</string>
	<key>CFBundleShortVersionString</key>
	<string>1.0.0</string>
	<key>UISupportedInterfaceOrientations</key>
	<array>
		<string>UIInterfaceOrientationPortrait</string>
		<string>UIInterfaceOrientationLandscapeLeft</string>
		<string>UIInterfaceOrientationLandscapeRight</string>
	</array>
	<key>UISupportedInterfaceOrientations~ipad</key>
	<array>
		<string>UIInterfaceOrientationPortrait</string>
		<string>UIInterfaceOrientationPortraitUpsideDown</string>
		<string>UIInterfaceOrientationLandscapeLeft</string>
		<string>UIInterfaceOrientationLandscapeRight</string>
	</array>
</dict>
</plist>
`
      },
      {
        path: 'android/app/src/main/AndroidManifest.xml',
        name: 'AndroidManifest.xml',
        language: 'xml',
        category: 'android',
        content: `<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.example.responsivedemo">

    <!-- Permissions for Background Accessibility & Voice Service -->
    <uses-permission android:name="android.permission.BIND_ACCESSIBILITY_SERVICE" />
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.WAKE_LOCK" />
    <uses-permission android:name="android.permission.SYSTEM_ALERT_WINDOW" />

    <application
        android:label="Flutter Responsive Catalog"
        android:name="\${applicationName}"
        android:icon="@mipmap/ic_launcher">
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:launchMode="singleTop"
            android:theme="@style/LaunchTheme"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|smallestScreenSize|locale|layoutDirection|fontScale|screenLayout|density|uiMode"
            android:hardwareAccelerated="true"
            android:windowSoftInputMode="adjustResize">
            <meta-data
              android:name="io.flutter.embedding.android.NormalTheme"
              android:resource="@style/NormalTheme"
              />
            <intent-filter>
                <action android:name="android.intent.action.MAIN"/>
                <category android:name="android.intent.category.LAUNCHER"/>
            </intent-filter>
        </activity>

        <!-- Android Accessibility Service Registration -->
        <service
            android:name=".AccessibilityBackgroundService"
            android:permission="android.permission.BIND_ACCESSIBILITY_SERVICE"
            android:exported="true">
            <intent-filter>
                <action android:name="android.accessibilityservice.AccessibilityService" />
            </intent-filter>
            <meta-data
                android:name="android.accessibilityservice"
                android:resource="@xml/accessibility_service_config" />
        </service>

        <meta-data
            android:name="flutterEmbedding"
            android:value="2" />
    </application>
</manifest>
`
      },
      {
        path: 'lib/services/accessibility_background_service.dart',
        name: 'accessibility_background_service.dart',
        language: 'dart',
        category: 'services',
        content: `import 'dart:async';
import 'package:flutter/services.dart';

/// Flutter Native Background Accessibility & Voice Service Controller
class AccessibilityBackgroundService {
  static const MethodChannel _channel = MethodChannel('com.example.accessibility/background');

  /// Start background accessibility voice listener & overlay
  static Future<bool> startBackgroundService() async {
    try {
      final bool success = await _channel.invokeMethod('startAccessibilityService');
      return success;
    } on PlatformException catch (e) {
      print('Failed to start accessibility service: \${e.message}');
      return false;
    }
  }

  /// Speak spoken feedback via TalkBack / TTS
  static Future<void> speakTalkBack(String announcement) async {
    try {
      await _channel.invokeMethod('speakTalkBack', {'text': announcement});
    } on PlatformException catch (e) {
      print('TTS Error: \${e.message}');
    }
  }

  /// Check if BIND_ACCESSIBILITY_SERVICE permission is granted
  static Future<bool> isAccessibilityPermissionGranted() async {
    try {
      final bool granted = await _channel.invokeMethod('isAccessibilityGranted');
      return granted;
    } on PlatformException {
      return false;
    }
  }
}
`
      }
    ]
  },
  {
    id: 'pulsefit',
    name: 'PulseFit - Fitness & Health',
    category: 'Health & Fitness',
    description: 'Cross-platform health companion with workout tracking, step counters, and Cupertino / Material 3 dual styling.',
    iconName: 'Activity',
    accentColor: '#10B981',
    initialRoute: 'home',
    features: [
      'Dual Cupertino (iOS) & Material 3 (Android) theme adapters',
      'Real-time step counter & calories burner simulation',
      'Custom painter fitness progress ring chart',
      'Local state persistence with Provider architecture',
      'iOS HealthKit & Android Health Connect permission manifests'
    ],
    files: [
      {
        path: 'pubspec.yaml',
        name: 'pubspec.yaml',
        language: 'yaml',
        category: 'config',
        content: `name: pulsefit
description: "A cross-platform Flutter fitness and health tracking application."
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.8
  provider: ^6.1.2
  shared_preferences: ^2.2.3
  google_fonts: ^6.2.1

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0

flutter:
  uses-material-design: true
  assets:
    - assets/images/
`
      },
      {
        path: 'lib/main.dart',
        name: 'main.dart',
        language: 'dart',
        category: 'main',
        content: `import 'dart:io' show Platform;
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart';
import 'package:provider/provider.dart';
import 'models/fitness_provider.dart';
import 'screens/home_screen.dart';
import 'screens/analytics_screen.dart';
import 'screens/profile_screen.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(
    ChangeNotifierProvider(
      create: (_) => FitnessProvider(),
      child: const PulseFitApp(),
    ),
  );
}

class PulseFitApp extends StatelessWidget {
  const PulseFitApp({super.key});

  @override
  Widget build(BuildContext context) {
    final fitnessProvider = Provider.of<FitnessProvider>(context);

    // Platform-adaptive theme selection (iOS Cupertino vs Android Material 3)
    if (fitnessProvider.useCupertinoStyle) {
      return CupertinoApp(
        title: 'PulseFit',
        theme: CupertinoThemeData(
          brightness: fitnessProvider.isDarkMode ? Brightness.dark : Brightness.light,
          primaryColor: const Color(0xFF10B981),
          scaffoldBackgroundColor: fitnessProvider.isDarkMode 
              ? const Color(0xFF0F172A) 
              : const Color(0xFFF8FAFC),
        ),
        home: const MainNavigationWrapper(),
        debugShowCheckedModeBanner: false,
      );
    }

    return MaterialApp(
      title: 'PulseFit',
      themeMode: fitnessProvider.isDarkMode ? ThemeMode.dark : ThemeMode.light,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF10B981),
          brightness: Brightness.light,
        ),
      ),
      darkTheme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF10B981),
          brightness: Brightness.dark,
        ),
      ),
      home: const MainNavigationWrapper(),
      debugShowCheckedModeBanner: false,
    );
  }
}

class MainNavigationWrapper extends StatefulWidget {
  const MainNavigationWrapper({super.key});

  @override
  State<MainNavigationWrapper> createState() => _MainNavigationWrapperState();
}

class _MainNavigationWrapperState extends State<MainNavigationWrapper> {
  int _selectedIndex = 0;

  final List<Widget> _screens = const [
    HomeScreen(),
    AnalyticsScreen(),
    ProfileScreen(),
  ];

  @override
  Widget build(BuildContext context) {
    final isCupertino = Provider.of<FitnessProvider>(context).useCupertinoStyle;

    if (isCupertino) {
      return CupertinoTabScaffold(
        tabBar: CupertinoTabBar(
          activeColor: const Color(0xFF10B981),
          items: const [
            BottomNavigationBarItem(
              icon: Icon(CupertinoIcons.heart_fill),
              label: 'Activity',
            ),
            BottomNavigationBarItem(
              icon: Icon(CupertinoIcons.chart_bar_square_fill),
              label: 'Analytics',
            ),
            BottomNavigationBarItem(
              icon: Icon(CupertinoIcons.person_fill),
              label: 'Profile',
            ),
          ],
        ),
        tabBuilder: (context, index) {
          return CupertinoTabView(
            builder: (context) => _screens[index],
          );
        },
      );
    }

    return Scaffold(
      body: _screens[_selectedIndex],
      bottomNavigationBar: NavigationBar(
        selectedIndex: _selectedIndex,
        onDestinationSelected: (index) => setState(() => _selectedIndex = index),
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.fitness_center_outlined),
            selectedIcon: Icon(Icons.fitness_center),
            label: 'Activity',
          ),
          NavigationDestination(
            icon: Icon(Icons.bar_chart_outlined),
            selectedIcon: Icon(Icons.bar_chart),
            label: 'Analytics',
          ),
          NavigationDestination(
            icon: Icon(Icons.person_outline),
            selectedIcon: Icon(Icons.person),
            label: 'Profile',
          ),
        ],
      ),
    );
  }
}
`
      },
      {
        path: 'lib/models/fitness_provider.dart',
        name: 'fitness_provider.dart',
        language: 'dart',
        category: 'models',
        content: `import 'package:flutter/foundation.dart';

class FitnessProvider extends ChangeNotifier {
  int _steps = 8420;
  final int _targetSteps = 10000;
  double _caloriesBurned = 540.5;
  double _activeMinutes = 48.0;
  double _waterLitres = 2.1;
  bool _isDarkMode = false;
  bool _useCupertinoStyle = true; // Toggle for iOS/Android preview mode

  int get steps => _steps;
  int get targetSteps => _targetSteps;
  double get caloriesBurned => _caloriesBurned;
  double get activeMinutes => _activeMinutes;
  double get waterLitres => _waterLitres;
  bool get isDarkMode => _isDarkMode;
  bool get useCupertinoStyle => _useCupertinoStyle;

  double get stepProgress => (_steps / _targetSteps).clamp(0.0, 1.0);

  void addSteps(int count) {
    _steps += count;
    _caloriesBurned += count * 0.04;
    _activeMinutes += count * 0.005;
    notifyListeners();
  }

  void addWater(double amount) {
    _waterLitres += amount;
    notifyListeners();
  }

  void toggleDarkMode(bool value) {
    _isDarkMode = value;
    notifyListeners();
  }

  void setPlatformStyle(bool isCupertino) {
    _useCupertinoStyle = isCupertino;
    notifyListeners();
  }
}
`
      },
      {
        path: 'lib/screens/home_screen.dart',
        name: 'home_screen.dart',
        language: 'dart',
        category: 'screens',
        content: `import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart';
import 'package:provider/provider.dart';
import '../models/fitness_provider.dart';
import '../widgets/progress_ring.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final fitness = Provider.of<FitnessProvider>(context);
    final isCupertino = fitness.useCupertinoStyle;

    final content = SingleChildScrollView(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Header Card
          Container(
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [Color(0xFF10B981), Color(0xFF059669)],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(20),
              boxShadow: [
                BoxShadow(
                  color: const Color(0xFF10B981).withOpacity(0.3),
                  blurRadius: 12,
                  offset: const Offset(0, 4),
                ),
              ],
            ),
            child: Column(
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: const [
                        Text(
                          'Daily Goal',
                          style: TextStyle(color: Colors.white70, fontSize: 14),
                        ),
                        SizedBox(height: 4),
                        Text(
                          '84% Completed',
                          style: TextStyle(
                            color: Colors.white,
                            fontSize: 22,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ],
                    ),
                    FitnessProgressRing(
                      progress: fitness.stepProgress,
                      size: 70,
                      strokeWidth: 8,
                      color: Colors.white,
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 24),

          // Stat Cards Grid
          GridView.count(
            crossAxisCount: 2,
            crossAxisSpacing: 12,
            mainAxisSpacing: 12,
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            children: [
              _buildStatCard(
                title: 'Steps',
                value: '\${fitness.steps}',
                subtitle: 'Target: \${fitness.targetSteps}',
                icon: isCupertino ? CupertinoIcons.flame : Icons.directions_walk,
                color: Colors.orange,
              ),
              _buildStatCard(
                title: 'Active Kcal',
                value: fitness.caloriesBurned.toStringAsFixed(1),
                subtitle: 'Goal: 650 kcal',
                icon: isCupertino ? CupertinoIcons.bolt_fill : Icons.local_fire_department,
                color: Colors.redAccent,
              ),
              _buildStatCard(
                title: 'Active Minutes',
                value: '\${fitness.activeMinutes.toInt()} m',
                subtitle: 'Goal: 60 mins',
                icon: isCupertino ? CupertinoIcons.stopwatch : Icons.timer,
                color: Colors.blueAccent,
              ),
              _buildStatCard(
                title: 'Hydration',
                value: '\${fitness.waterLitres.toStringAsFixed(1)} L',
                subtitle: 'Target: 3.0 L',
                icon: isCupertino ? CupertinoIcons.drop_fill : Icons.water_drop,
                color: Colors.cyan,
              ),
            ],
          ),
          const SizedBox(height: 24),

          // Quick Action Button
          SizedBox(
            width: double.infinity,
            height: 50,
            child: isCupertino
                ? CupertinoButton.filled(
                    onPressed: () => fitness.addSteps(500),
                    borderRadius: BorderRadius.circular(14),
                    child: const Text('Log 500 Steps (+20 kcal)'),
                  )
                : ElevatedButton.icon(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF10B981),
                      foregroundColor: Colors.white,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(14),
                      ),
                    ),
                    onPressed: () => fitness.addSteps(500),
                    icon: const Icon(Icons.add),
                    label: const Text('Log 500 Steps (+20 kcal)'),
                  ),
          ),
        ],
      ),
    );

    if (isCupertino) {
      return CupertinoPageScaffold(
        navigationBar: const CupertinoNavigationBar(
          middle: Text('PulseFit Activity'),
        ),
        child: SafeArea(child: content),
      );
    }

    return Scaffold(
      appBar: AppBar(
        title: const Text('PulseFit Activity'),
        actions: [
          IconButton(
            icon: const Icon(Icons.add_circle_outline),
            onPressed: () => fitness.addSteps(1000),
          ),
        ],
      ),
      body: content,
    );
  }

  Widget _buildStatCard({
    required String title,
    required String value,
    required String subtitle,
    required IconData icon,
    required Color color,
  }) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.grey.withOpacity(0.08),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Colors.grey.withOpacity(0.12)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Icon(icon, color: color, size: 28),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                value,
                style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 2),
              Text(
                title,
                style: const TextStyle(fontSize: 13, color: Colors.grey),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
`
      },
      {
        path: 'lib/widgets/progress_ring.dart',
        name: 'progress_ring.dart',
        language: 'dart',
        category: 'widgets',
        content: `import 'dart:math';
import 'package:flutter/material.dart';

class FitnessProgressRing extends StatelessWidget {
  final double progress;
  final double size;
  final double strokeWidth;
  final Color color;

  const FitnessProgressRing({
    super.key,
    required this.progress,
    this.size = 60,
    this.strokeWidth = 6,
    this.color = const Color(0xFF10B981),
  });

  @override
  Widget build(BuildContext context) {
    return CustomPaint(
      size: Size(size, size),
      painter: _RingPainter(
        progress: progress,
        strokeWidth: strokeWidth,
        color: color,
      ),
    );
  }
}

class _RingPainter extends CustomPainter {
  final double progress;
  final double strokeWidth;
  final Color color;

  _RingPainter({
    required this.progress,
    required this.strokeWidth,
    required this.color,
  });

  @override
  void paint(Canvas canvas, Size size) {
    final center = Offset(size.width / 2, size.height / 2);
    final radius = (size.width - strokeWidth) / 2;

    final bgPaint = Paint()
      ..color = color.withOpacity(0.2)
      ..strokeWidth = strokeWidth
      ..style = PaintingStyle.stroke;

    final fgPaint = Paint()
      ..color = color
      ..strokeWidth = strokeWidth
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round;

    canvas.drawCircle(center, radius, bgPaint);
    double sweepAngle = 2 * pi * progress;
    canvas.drawArc(
      Rect.fromCircle(center: center, radius: radius),
      -pi / 2,
      sweepAngle,
      false,
      fgPaint,
    );
  }

  @override
  bool shouldRepaint(covariant _RingPainter oldDelegate) {
    return oldDelegate.progress != progress;
  }
}
`
      },
      {
        path: 'ios/Runner/Info.plist',
        name: 'Info.plist',
        language: 'plist',
        category: 'ios',
        content: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>CFBundleDevelopmentRegion</key>
	<string>$(DEVELOPMENT_LANGUAGE)</string>
	<key>CFBundleDisplayName</key>
	<string>PulseFit</string>
	<key>CFBundleExecutable</key>
	<string>$(EXECUTABLE_NAME)</string>
	<key>CFBundleIdentifier</key>
	<string>com.example.pulsefit</string>
	<key>CFBundleInfoDictionaryVersion</key>
	<string>6.0</string>
	<key>CFBundleName</key>
	<string>pulsefit</string>
	<key>CFBundlePackageType</key>
	<string>APPL</string>
	<key>CFBundleShortVersionString</key>
	<string>$(FLUTTER_BUILD_NAME)</string>
	<key>CFBundleVersion</key>
	<string>$(FLUTTER_BUILD_NUMBER)</string>
	<key>LSRequiresIPhoneOS</key>
	<true/>
	<key>NSHealthShareUsageDescription</key>
	<string>PulseFit uses your fitness data to show daily step counts and active calorie burn stats.</string>
	<key>NSHealthUpdateUsageDescription</key>
	<string>PulseFit updates health logs when workouts are recorded in app.</string>
	<key>NSMotionUsageDescription</key>
	<string>PulseFit needs step detection access to calculate live walking activity.</string>
	<key>UILaunchStoryboardName</key>
	<string>LaunchScreen</string>
	<key>UIMainStoryboardFile</key>
	<string>Main</string>
	<key>UISupportedInterfaceOrientations</key>
	<array>
		<string>UIInterfaceOrientationPortrait</string>
		<string>UIInterfaceOrientationLandscapeLeft</string>
		<string>UIInterfaceOrientationLandscapeRight</string>
	</array>
</dict>
</plist>
`
      },
      {
        path: 'android/app/src/main/AndroidManifest.xml',
        name: 'AndroidManifest.xml',
        language: 'xml',
        category: 'android',
        content: `manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.example.pulsefit">

    <uses-permission android:name="android.permission.ACTIVITY_RECOGNITION" />
    <uses-permission android:name="android.permission.BODY_SENSORS" />
    <uses-permission android:name="android.permission.INTERNET" />

    <application
        android:label="PulseFit"
        android:name="\${applicationName}"
        android:icon="@mipmap/ic_launcher">
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:launchMode="singleTop"
            android:theme="@style/LaunchTheme"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|smallestScreenSize|locale|layoutDirection|fontScale|screenLayout|density|uiMode"
            android:hardwareAccelerated="true"
            android:windowSoftInputMode="adjustResize">
            <meta-data
              android:name="io.flutter.embedding.android.NormalTheme"
              android:resource="@style/NormalTheme"
              />
            <intent-filter>
                <action android:name="android.intent.action.MAIN"/>
                <category android:name="android.intent.category.LAUNCHER"/>
            </intent-filter>
        </activity>
        <meta-data
            android:name="flutterEmbedding"
            android:value="2" />
    </application>
</manifest>
`
      }
    ]
  },
  {
    id: 'zenithpay',
    name: 'ZenithPay - Fintech & Wallet',
    category: 'Finance & Banking',
    description: 'Modern mobile banking app featuring digital card management, quick send, biometric auth, and transaction metrics.',
    iconName: 'CreditCard',
    accentColor: '#6366F1',
    initialRoute: 'home',
    features: [
      'Interactive 3D gradient card flip widget',
      'Biometric authentication prompt (FaceID / TouchID / Android Biometrics)',
      'Quick transfer & contacts selection slider',
      'Transaction history with filtering & search',
      'iOS & Android secure storage plugin configuration'
    ],
    files: [
      {
        path: 'pubspec.yaml',
        name: 'pubspec.yaml',
        language: 'yaml',
        category: 'config',
        content: `name: zenithpay
description: "Cross-platform mobile banking and digital wallet built with Flutter."
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.8
  local_auth: ^2.1.8
  flutter_secure_storage: ^9.0.0
  intl: ^0.19.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0

flutter:
  uses-material-design: true
`
      },
      {
        path: 'lib/main.dart',
        name: 'main.dart',
        language: 'dart',
        category: 'main',
        content: `import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart';
import 'screens/wallet_home.dart';

void main() {
  runApp(const ZenithPayApp());
}

class ZenithPayApp extends StatelessWidget {
  const ZenithPayApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'ZenithPay',
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF6366F1),
          brightness: Brightness.light,
        ),
        scaffoldBackgroundColor: const Color(0xFFF8FAFC),
      ),
      darkTheme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF6366F1),
          brightness: Brightness.dark,
        ),
      ),
      home: const WalletHomeScreen(),
      debugShowCheckedModeBanner: false,
    );
  }
}
`
      },
      {
        path: 'lib/screens/wallet_home.dart',
        name: 'wallet_home.dart',
        language: 'dart',
        category: 'screens',
        content: `import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart';

class WalletHomeScreen extends StatefulWidget {
  const WalletHomeScreen({super.key});

  @override
  State<WalletHomeScreen> createState() => _WalletHomeScreenState();
}

class _WalletHomeScreenState extends State<WalletHomeScreen> {
  double _balance = 14250.80;
  bool _isCardHidden = false;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Zenith Wallet'),
        actions: [
          IconButton(
            icon: Icon(_isCardHidden ? Icons.visibility_off : Icons.visibility),
            onPressed: () => setState(() => _isCardHidden = !_isCardHidden),
          ),
          IconButton(
            icon: const Icon(Icons.notifications_none),
            onPressed: () {},
          )
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Card Widget
            Container(
              height: 200,
              width: double.infinity,
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                gradient: const LinearGradient(
                  colors: [Color(0xFF6366F1), Color(0xFF4F46E5), Color(0xFF312E81)],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
                borderRadius: BorderRadius.circular(20),
                boxShadow: [
                  BoxShadow(
                    color: const Color(0xFF6366F1).withOpacity(0.35),
                    blurRadius: 15,
                    offset: const Offset(0, 8),
                  )
                ],
              ),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: const [
                      Text('ZENITH BLACK', style: TextStyle(color: Colors.white70, letterSpacing: 1.5, fontWeight: FontWeight.bold)),
                      Icon(Icons.contactless, color: Colors.white70),
                    ],
                  ),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('Total Balance', style: TextStyle(color: Colors.white60, fontSize: 13)),
                      const SizedBox(height: 4),
                      Text(
                        _isCardHidden ? '••••••••' : '\$\${_balance.toStringAsFixed(2)}',
                        style: const TextStyle(color: Colors.white, fontSize: 28, fontWeight: FontWeight.bold),
                      ),
                    ],
                  ),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: const [
                      Text('•••• •••• •••• 8842', style: TextStyle(color: Colors.white, letterSpacing: 2)),
                      Text('08/28', style: TextStyle(color: Colors.white70)),
                    ],
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),

            // Quick Transfer Options
            const Text('Quick Action', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 12),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceAround,
              children: [
                _buildActionButton(Icons.send, 'Send', () {}),
                _buildActionButton(Icons.move_to_inbox, 'Receive', () {}),
                _buildActionButton(Icons.qr_code_scanner, 'Scan', () {}),
                _buildActionButton(Icons.add, 'Top Up', () {}),
              ],
            ),
            const SizedBox(height: 24),

            // Recent Transactions
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text('Recent Activity', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                TextButton(onPressed: () {}, child: const Text('See All')),
              ],
            ),
            const SizedBox(height: 8),
            _buildTransactionTile('Apple Store', 'iPhone 16 Pro', -\$999.00, Icons.apple, Colors.black),
            _buildTransactionTile('Coffee House', 'Latte & Pastry', -\$12.50, Icons.local_cafe, Colors.brown),
            _buildTransactionTile('Salary Deposit', 'Global Tech Inc.', 4850.00, Icons.arrow_downward, Colors.green),
          ],
        ),
      ),
    );
  }

  Widget _buildActionButton(IconData icon, String label, VoidCallback onTap) {
    return Column(
      children: [
        InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(16),
          child: Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: const Color(0xFF6366F1).withOpacity(0.1),
              borderRadius: BorderRadius.circular(16),
            ),
            child: Icon(icon, color: const Color(0xFF6366F1), size: 26),
          ),
        ),
        const SizedBox(height: 6),
        Text(label, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w500)),
      ],
    );
  }

  Widget _buildTransactionTile(String title, String sub, double amount, IconData icon, Color color) {
    final isNegative = amount < 0;
    return Card(
      elevation: 0,
      margin: const EdgeInsets.symmetric(vertical: 6),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
      child: ListTile(
        leading: CircleAvatar(
          backgroundColor: color.withOpacity(0.1),
          child: Icon(icon, color: color, size: 20),
        ),
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.w600)),
        subtitle: Text(sub, style: const TextStyle(fontSize: 12)),
        trailing: Text(
          '\${isNegative ? "" : "+"}\$\${amount.toStringAsFixed(2)}',
          style: TextStyle(
            fontWeight: FontWeight.bold,
            color: isNegative ? Colors.red : Colors.green,
          ),
        ),
      ),
    );
  }
}
`
      }
    ]
  },
  {
    id: 'novaai',
    name: 'NovaAI - AI Assistant Companion',
    category: 'Artificial Intelligence',
    description: 'Cross-platform AI chat & voice interface with real-time streaming response layout, prompt cards, and dark theme UI.',
    iconName: 'Bot',
    accentColor: '#8B5CF6',
    initialRoute: 'home',
    features: [
      'Real-time streaming text animation UI pattern',
      'Voice wave audio visualizer widget',
      'Platform adaptive dialogs & text fields',
      'Multi-model selection menu (Gemini Flash, Pro, Vision)',
      'Markdown text rendering for chat responses'
    ],
    files: [
      {
        path: 'pubspec.yaml',
        name: 'pubspec.yaml',
        language: 'yaml',
        category: 'config',
        content: `name: novaai
description: "Cross-platform Flutter AI Assistant app."
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.8
  google_generative_ai: ^0.4.0
  flutter_markdown: ^0.7.1

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0

flutter:
  uses-material-design: true
`
      },
      {
        path: 'lib/main.dart',
        name: 'main.dart',
        language: 'dart',
        category: 'main',
        content: `import 'package:flutter/material.dart';
import 'screens/chat_screen.dart';

void main() {
  runApp(const NovaAIApp());
}

class NovaAIApp extends StatelessWidget {
  const NovaAIApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Nova AI',
      theme: ThemeData.dark().copyWith(
        primaryColor: const Color(0xFF8B5CF6),
        scaffoldBackgroundColor: const Color(0xFF0F172A),
        colorScheme: const ColorScheme.dark(
          primary: Color(0xFF8B5CF6),
          secondary: Color(0xFFA78BFA),
          surface: Color(0xFF1E293B),
        ),
      ),
      home: const ChatScreen(),
      debugShowCheckedModeBanner: false,
    );
  }
}
`
      },
      {
        path: 'lib/screens/chat_screen.dart',
        name: 'chat_screen.dart',
        language: 'dart',
        category: 'screens',
        content: `import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart';

class ChatScreen extends StatefulWidget {
  const ChatScreen({super.key});

  @override
  State<ChatScreen> createState() => _ChatScreenState();
}

class _ChatScreenState extends State<ChatScreen> {
  final TextEditingController _controller = TextEditingController();
  final List<Map<String, dynamic>> _messages = [
    {
      'isUser': false,
      'text': 'Hello! I am Nova AI, your cross-platform Flutter assistant. How can I assist you today?',
      'time': '10:00 AM'
    },
    {
      'isUser': true,
      'text': 'Can you show me how to adapt UI between iOS Cupertino and Android Material 3 in Flutter?',
      'time': '10:01 AM'
    },
    {
      'isUser': false,
      'text': 'Certainly! In Flutter, you can use conditional rendering based on \`Theme.of(context).platform\` or check \`kIsWeb\` / \`Platform.isIOS\` to switch between \`CupertinoApp\` and \`MaterialApp\`, or use adaptive widgets like \`Switch.adaptive\` and \`Slider.adaptive\`!',
      'time': '10:01 AM'
    }
  ];

  void _sendMessage() {
    if (_controller.text.trim().isEmpty) return;
    setState(() {
      _messages.add({
        'isUser': true,
        'text': _controller.text,
        'time': 'Just now'
      });
      _messages.add({
        'isUser': false,
        'text': 'I processed your request using Gemini AI on cross-platform Dart runtime!',
        'time': 'Just now'
      });
      _controller.clear();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        backgroundColor: const Color(0xFF1E293B),
        elevation: 0,
        title: Row(
          children: const [
            CircleAvatar(
              backgroundColor: Color(0xFF8B5CF6),
              radius: 16,
              child: Icon(Icons.bolt, color: Colors.white, size: 18),
            ),
            SizedBox(width: 10),
            Text('Nova AI', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          ],
        ),
        actions: [
          IconButton(icon: const Icon(Icons.share), onPressed: () {}),
        ],
      ),
      body: Column(
        children: [
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.all(16),
              itemCount: _messages.length,
              itemBuilder: (context, index) {
                final msg = _messages[index];
                final isUser = msg['isUser'] as bool;
                return Align(
                  alignment: isUser ? Alignment.centerRight : Alignment.centerLeft,
                  child: Container(
                    margin: const EdgeInsets.only(bottom: 12),
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                    constraints: BoxConstraints(
                      maxWidth: MediaQuery.of(context).size.width * 0.78,
                    ),
                    decoration: BoxDecoration(
                      color: isUser ? const Color(0xFF8B5CF6) : const Color(0xFF1E293B),
                      borderRadius: BorderRadius.circular(18).copyWith(
                        bottomRight: isUser ? Radius.zero : const Radius.circular(18),
                        bottomLeft: !isUser ? Radius.zero : const Radius.circular(18),
                      ),
                    ),
                    child: Text(
                      msg['text'] as String,
                      style: const TextStyle(color: Colors.white, fontSize: 14, height: 1.4),
                    ),
                  ),
                );
              },
            ),
          ),
          Container(
            padding: const EdgeInsets.all(12),
            color: const Color(0xFF1E293B),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _controller,
                    decoration: InputDecoration(
                      hintText: 'Type a message...',
                      hintStyle: const TextStyle(color: Colors.white38),
                      filled: true,
                      fillColor: const Color(0xFF0F172A),
                      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(24),
                        borderSide: BorderSide.none,
                      ),
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                IconButton(
                  icon: const Icon(Icons.send_rounded, color: Color(0xFF8B5CF6)),
                  onPressed: _sendMessage,
                ),
              ],
            ),
          )
        ],
      ),
    );
  }
}
`
      }
    ]
  }
];
