export const PROJECT = {
  name: 'ExampleProject',
  scheme: 'ExampleProject',
  target: 'macOS 26.0',
  files: [
    {
      id: 'app',
      name: 'ExampleProjectApp.swift',
      group: 'ExampleProject',
      content: `import SwiftUI

@main
struct ExampleProjectApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView()
                .frame(minWidth: 520, minHeight: 380)
        }
        .windowStyle(.hiddenTitleBar)
        .windowResizability(.contentSize)
    }
}
`,
    },
    {
      id: 'content',
      name: 'ContentView.swift',
      group: 'ExampleProject',
      content: `import SwiftUI

struct ContentView: View {
    @State private var greeting = "Hello, Tahoe"
    @State private var isGlassOn = true

    var body: some View {
        VStack(spacing: 20) {
            Image(systemName: "sparkles")
                .font(.system(size: 44, weight: .light))
                .foregroundStyle(.tint)

            Text(greeting)
                .font(.largeTitle.weight(.semibold))

            Text("Liquid glass, live controls and a real desktop.")
                .font(.callout)
                .foregroundStyle(.secondary)

            Toggle("Glass materials", isOn: $isGlassOn)
                .toggleStyle(.switch)

            Button("Change Greeting") {
                greeting = "Hello, Sequoia"
            }
            .buttonStyle(.borderedProminent)
            .controlSize(.large)
        }
        .padding(40)
        .background(.ultraThinMaterial)
    }
}
`,
    },
    {
      id: 'card',
      name: 'GlassCard.swift',
      group: 'ExampleProject',
      content: `import SwiftUI

struct GlassCard<Content: View>: View {
    @ViewBuilder var content: Content

    var body: some View {
        content
            .padding(20)
            .background(.regularMaterial, in: RoundedRectangle(cornerRadius: 18, style: .continuous))
            .overlay {
                RoundedRectangle(cornerRadius: 18, style: .continuous)
                    .strokeBorder(.white.opacity(0.35), lineWidth: 0.5)
            }
            .shadow(color: .black.opacity(0.18), radius: 22, y: 12)
    }
}
`,
    },
    {
      id: 'info',
      name: 'Info.plist',
      group: 'ExampleProject',
      content: `<plist version="1.0">
<dict>
    <key>CFBundleName</key>
    <string>ExampleProject</string>
    <key>LSMinimumSystemVersion</key>
    <string>26.0</string>
    <key>NSHighResolutionCapable</key>
    <true/>
</dict>
</plist>
`,
    },
  ],
};

export const BUILD_STEPS = [
  'Resolving package dependencies',
  'Preparing build of Example',
  'Compiling ExampleProjectApp.swift',
  'Compiling ContentView.swift',
  'Compiling GlassCard.swift',
  'Linking ExampleProject',
  'Signing with development certificate',
  'Build succeeded in 1.42s',
];
