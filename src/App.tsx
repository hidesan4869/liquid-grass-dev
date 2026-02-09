import LiquidGlass from './components/LiquidGlass'
import LiquidGlassBlur from './components/LiquidGlassBlur'
import imageBackground from '/reaf.jpg'
import imageBackgroundSky from '/sky.jpg'
import imageBackgroundAsuno from '/asunoyozora.jpg'

const App = () => {
  return (
    <>
      {/* セクション1: reaf.jpg 背景 */}
      <div className="relative min-h-screen p-6 sm:p-8">
        <img
          src={imageBackground}
          alt="Background"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="mx-auto max-w-5xl space-y-8">
          <header className="mb-12 text-center">
            <h1 className="mb-2 text-4xl font-bold tracking-tight text-white drop-shadow-lg sm:text-5xl">
              Liquid Glass
            </h1>
            <p className="text-sm text-white/80 sm:text-base">
              A React component with liquid frosted glass effect
            </p>
          </header>

          <section className="space-y-6">
            <h2 className="text-xs font-semibold tracking-wider text-white/60 uppercase">
              Cards
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <LiquidGlassBlur
                className="rounded-xl p-6 transition-transform hover:scale-[1.02]"
                backdropBlur={3}
              >
                <h3 className="mb-2 text-base font-semibold text-white">
                  Default Glass
                </h3>
                <p className="text-sm leading-relaxed text-white/80">
                  Clean frosted glass effect with default settings
                </p>
              </LiquidGlassBlur>

              <LiquidGlassBlur
                className="rounded-xl p-6 transition-transform hover:scale-[1.02]"
                tintColor="rgba(255, 255, 255, 0.15)"
                backdropBlur={5}
              >
                <h3 className="mb-2 text-base font-semibold text-white">
                  Light Tint
                </h3>
                <p className="text-sm leading-relaxed text-white/80">
                  Subtle white overlay with enhanced blur
                </p>
              </LiquidGlassBlur>

              <LiquidGlassBlur
                className="rounded-xl p-6 transition-transform hover:scale-[1.02]"
                tintColor="rgba(0, 0, 0, 0.3)"
                backdropBlur={4}
              >
                <h3 className="mb-2 text-base font-semibold text-white">
                  Dark Tint
                </h3>
                <p className="text-sm leading-relaxed text-white/80">
                  Dark overlay for better contrast
                </p>
              </LiquidGlassBlur>
            </div>
          </section>
        </div>
      </div>

      {/* セクション2: sky.jpg 背景 */}
      <div className="relative min-h-screen p-6 sm:p-8">
        <img
          src={imageBackgroundSky}
          alt="Background"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="mx-auto max-w-5xl space-y-8">
          <section className="space-y-6">
            <h2 className="text-xl font-semibold tracking-wider text-white/60 uppercase">
              Buttons
            </h2>

            {/* ダークネイビー背景 */}
            <div className="rounded-2xl bg-black/80 p-8">
              <p className="mb-4 text-xs font-semibold tracking-wider text-white/50 uppercase">
                Dark Navy
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <LiquidGlass
                  as="button"
                  className="rounded-full px-6 py-2.5 text-sm font-medium text-white transition-all hover:scale-105"
                  backdropBlur={2}
                >
                  Default
                </LiquidGlass>
                <LiquidGlass
                  as="button"
                  className="rounded-full px-6 py-2.5 text-sm font-medium text-white transition-all hover:scale-105"
                  tintColor="rgba(0, 0, 0, 0.2)"
                  backdropBlur={3}
                >
                  Dark Tint
                </LiquidGlass>
                <LiquidGlass
                  as="button"
                  className="rounded-full px-6 py-2.5 text-sm font-medium text-white transition-all hover:scale-105"
                  tintColor="rgba(255, 255, 255, 0.3)"
                  backdropBlur={2}
                >
                  Light Tint
                </LiquidGlass>
              </div>
            </div>

            {/* パープル〜ピンク グラデーション背景 */}
            <div className="rounded-2xl bg-gradient-to-r from-purple-800 to-pink-700 p-8">
              <p className="mb-4 text-xs font-semibold tracking-wider text-white/50 uppercase">
                Purple / Pink
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <LiquidGlassBlur
                  as="button"
                  className="rounded-full px-6 py-2.5 text-sm font-medium text-white transition-all hover:scale-105"
                  backdropBlur={4}
                >
                  Blur Default
                </LiquidGlassBlur>
                <LiquidGlassBlur
                  as="button"
                  className="rounded-full px-6 py-2.5 text-sm font-medium text-white transition-all hover:scale-105"
                  tintColor="rgba(0, 0, 0, 0.3)"
                  backdropBlur={6}
                >
                  Blur Dark
                </LiquidGlassBlur>
                <LiquidGlassBlur
                  as="button"
                  className="rounded-full px-6 py-2.5 text-sm font-medium text-white transition-all hover:scale-105"
                  tintColor="rgba(255, 255, 255, 0.2)"
                  backdropBlur={4}
                >
                  Blur Light
                </LiquidGlassBlur>
              </div>
            </div>

            {/* ティール〜エメラルド グラデーション背景 */}
            <div className="rounded-2xl bg-gradient-to-br from-teal-700 to-emerald-900 p-8">
              <p className="mb-4 text-xs font-semibold tracking-wider text-white/50 uppercase">
                Teal / Emerald
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <LiquidGlass
                  as="button"
                  className="rounded-full px-8 py-3 text-sm font-medium text-white transition-all hover:scale-105"
                  backdropBlur={5}
                  tintColor="rgba(255, 255, 255, 0.1)"
                >
                  Subtle
                </LiquidGlass>
                <LiquidGlassBlur
                  as="button"
                  className="rounded-full px-8 py-3 text-sm font-medium text-white transition-all hover:scale-105"
                  backdropBlur={8}
                  tintColor="rgba(0, 0, 0, 0.4)"
                >
                  Heavy Blur
                </LiquidGlassBlur>
                <LiquidGlass
                  as="button"
                  className="rounded-full px-8 py-3 text-sm font-medium text-white transition-all hover:scale-105"
                  backdropBlur={3}
                  tintColor="rgba(255, 255, 255, 0.35)"
                >
                  Frosted
                </LiquidGlass>
              </div>
            </div>

            {/* ウォーム オレンジ〜アンバー背景 */}
            <div className="rounded-2xl bg-gradient-to-r from-orange-700 to-amber-800 p-8">
              <p className="mb-4 text-xs font-semibold tracking-wider text-white/50 uppercase">
                Warm Orange
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <LiquidGlassBlur
                  as="button"
                  className="rounded-full px-6 py-2.5 text-sm font-medium text-white transition-all hover:scale-105"
                  backdropBlur={3}
                  tintColor="rgba(255, 255, 255, 0.15)"
                >
                  Warm Light
                </LiquidGlassBlur>
                <LiquidGlass
                  as="button"
                  className="rounded-full px-6 py-2.5 text-sm font-medium text-white transition-all hover:scale-105"
                  backdropBlur={4}
                  tintColor="rgba(0, 0, 0, 0.25)"
                >
                  Warm Dark
                </LiquidGlass>
                <LiquidGlassBlur
                  as="button"
                  className="rounded-full px-6 py-2.5 text-sm font-medium text-white transition-all hover:scale-105"
                  backdropBlur={6}
                >
                  Warm Default
                </LiquidGlassBlur>
              </div>
            </div>
          </section>

        </div>
      </div>

      {/* セクション3: asunoyozora.jpg 背景 */}
      <div className="relative min-h-screen p-6 sm:p-8">
        <img
          src={imageBackgroundAsuno}
          alt="Background"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="mx-auto max-w-5xl space-y-8">
          
          <section className="space-y-6">
            <h2 className="text-xs font-semibold tracking-wider text-white/60 uppercase">
              Large Panel
            </h2>
            <LiquidGlassBlur
              className="rounded-2xl p-8"
              backdropBlur={4}
              tintColor="rgba(255, 255, 255, 0.1)"
            >
              <div className="grid gap-6 sm:grid-cols-3">
                <div>
                  <h3 className="mb-1.5 text-sm font-semibold text-white">
                    Easy to Use
                  </h3>
                  <p className="text-xs leading-relaxed text-white/70">
                    Simple API with TailwindCSS integration
                  </p>
                </div>
                <div>
                  <h3 className="mb-1.5 text-sm font-semibold text-white">
                    Customizable
                  </h3>
                  <p className="text-xs leading-relaxed text-white/70">
                    Full control over blur, tint and liquid effect
                  </p>
                </div>
                <div>
                  <h3 className="mb-1.5 text-sm font-semibold text-white">
                    TypeScript
                  </h3>
                  <p className="text-xs leading-relaxed text-white/70">
                    Complete type safety out of the box
                  </p>
                </div>
              </div>
            </LiquidGlassBlur>
          </section>
          <section className="space-y-6">
            <h2 className="text-xs font-semibold tracking-wider text-white/60 uppercase">
              Shapes
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <LiquidGlassBlur className="flex aspect-square items-center justify-center rounded-full p-6">
                <span className="text-center text-sm font-medium text-white">
                  Circle
                </span>
              </LiquidGlassBlur>

              <LiquidGlassBlur className="flex aspect-square items-center justify-center rounded-2xl p-6">
                <span className="text-center text-sm font-medium text-white">
                  Rounded
                </span>
              </LiquidGlassBlur>

              <LiquidGlassBlur className="flex aspect-square items-center justify-center p-6">
                <span className="text-center text-sm font-medium text-white">
                  Square
                </span>
              </LiquidGlassBlur>
            </div>
          </section>

          <footer className="pt-8 text-center">
            <LiquidGlassBlur
              className="mx-auto inline-block rounded-lg px-4 py-2"
              tintColor="rgba(0, 0, 0, 0.3)"
            >
              <p className="text-xs text-white/90">
                Made by <span className="font-semibold">@creativoma</span>
              </p>
            </LiquidGlassBlur>
          </footer>
        </div>
      </div>
    </>
  )
}

export default App
