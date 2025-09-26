import { Button } from "@/components/ui/button"
import { Sparkles, Heart, Shield, Droplets } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-primary overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-accent animate-float" />
        <div
          className="absolute top-40 right-20 w-24 h-24 rounded-full bg-accent-secondary animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-40 left-1/4 w-20 h-20 rounded-full bg-accent animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="mb-6">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-[#da7ea8]/20 rounded-2xl blur-xl scale-110"></div>
                  <div className="relative bg-[#da7ea8]/90 backdrop-blur-sm rounded-2xl p-3 shadow-2xl border border-white/30">
                    <img
                      src="/images/logo.png"
                      alt="QUEENCY - Gel bôi phụ khoa"
                      className="h-20 md:h-28 lg:h-32 w-auto drop-shadow-lg"
                    />
                  </div>
                </div>
              </div>

              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-balance leading-tight">
                <span className="text-foreground">Se khít thanh xuân,</span>
                <br />
                <span className="text-foreground">giữ lửa yêu thương</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground text-pretty max-w-2xl">
                Giải pháp chăm sóc toàn diện 4-trong-1 cho "khu vườn bí mật", bảo chứng bởi công nghệ Nano Bạc & tinh
                hoa thảo dược.
              </p>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-white/50 rounded-2xl backdrop-blur-sm">
                <Shield className="w-6 h-6 text-accent" />
                <span className="font-medium">Kháng khuẩn sâu</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white/50 rounded-2xl backdrop-blur-sm">
                <Heart className="w-6 h-6 text-accent" />
                <span className="font-medium">Se khít & hồng hào</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white/50 rounded-2xl backdrop-blur-sm">
                <Droplets className="w-6 h-6 text-accent" />
                <span className="font-medium">Dưỡng ẩm êm dịu</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white/50 rounded-2xl backdrop-blur-sm">
                <Sparkles className="w-6 h-6 text-accent" />
                <span className="font-medium">Tăng hưng phấn</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white px-8 py-4 text-lg font-semibold animate-glow"
                asChild
              >
                <a href="https://tongkho.ecoop.vn/search?query=queency" target="_blank" rel="noopener noreferrer">
                  Đặt hàng ngay
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-accent text-accent hover:bg-accent hover:text-white px-8 py-4 text-lg font-semibold bg-transparent"
              >
                Nhận tư vấn miễn phí
              </Button>
            </div>
          </div>

          {/* Product Image */}
          <div className="relative">
            <div className="relative z-10 animate-float">
              <img
                src="/images/queency-gift-set.jpg"
                alt="QUEENCY Gel bôi phụ khoa - Bộ quà tặng cao cấp"
                className="w-full max-w-md mx-auto rounded-3xl shadow-2xl"
              />
            </div>
            {/* Decorative glow */}
            <div className="absolute inset-0 bg-gradient-accent rounded-3xl blur-3xl opacity-20 scale-110" />
          </div>
        </div>
      </div>
    </section>
  )
}
