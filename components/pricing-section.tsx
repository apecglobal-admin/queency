import { Button } from "@/components/ui/button"
import { Check, Star, Crown, Gem } from "lucide-react"
import Image from "next/image"

export function PricingSection() {
  return (
    <section className="py-20 bg-gradient-primary">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="space-y-6 mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-balance">
              Bảng Giá <span className="text-gradient">QUEENCY</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Cam kết 100% thành phần thiên nhiên - Lựa chọn gói phù hợp với nhu cầu
            </p>
          </div>

          <div className="mb-16">
            <div className="relative inline-block rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/pricing-chart.jpg"
                alt="Bảng giá QUEENCY - Cam kết 100% thành phần thiên nhiên"
                width={800}
                height={1200}
                className="w-full max-w-2xl h-auto"
                priority
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Basic Package */}
            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <div className="text-center space-y-4 mb-8">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Star className="w-6 h-6 text-accent" />
                  <h3 className="font-serif text-xl font-bold">QUEENCY KLT</h3>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-accent">1.790.000đ</div>
                  <div className="text-sm text-muted-foreground">Hộp 3 chai x 20g</div>
                  <div className="text-xs text-muted-foreground">MS: QVIP01</div>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Liệu trình 3 tháng cơ bản</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Công nghệ nano bạc</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Miễn phí vận chuyển</span>
                </div>
              </div>

              <Button className="w-full bg-accent hover:bg-accent/90 text-white" asChild>
                <a href="https://tongkho.ecoop.vn/search?query=queency" target="_blank" rel="noopener noreferrer">
                  Mua ngay
                </a>
              </Button>
            </div>

            {/* Premium Package */}
            <div className="bg-white p-8 rounded-3xl shadow-xl relative border-2 border-purple-500">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                  <Crown className="w-4 h-4" />
                  Premium
                </div>
              </div>

              <div className="text-center space-y-4 mb-8">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Crown className="w-6 h-6 text-purple-500" />
                  <h3 className="font-serif text-xl font-bold">Royal Amethyst Wings</h3>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-purple-500">7.900.000đ</div>
                  <div className="text-sm text-muted-foreground">Hộp 3 chai x 30g</div>
                  <div className="text-xs text-muted-foreground">MS: QPR01</div>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Liệu trình cao cấp 3 tháng</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Công thức nâng cấp</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Tư vấn chuyên sâu</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Hộp quà cao cấp</span>
                </div>
              </div>

              <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white" asChild>
                <a href="https://tongkho.ecoop.vn/search?query=queency" target="_blank" rel="noopener noreferrer">
                  Chọn gói Premium
                </a>
              </Button>
            </div>

            {/* Luxury Package */}
            <div className="bg-white p-8 rounded-3xl shadow-xl relative border-2 border-red-600">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                  <Gem className="w-4 h-4" />
                  Luxury
                </div>
              </div>

              <div className="text-center space-y-4 mb-8">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Gem className="w-6 h-6 text-red-600" />
                  <h3 className="font-serif text-xl font-bold">Ruby Treasure Case</h3>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-red-600">9.900.000đ</div>
                  <div className="text-sm text-muted-foreground">Hộp 4 chai x 30g</div>
                  <div className="text-xs text-muted-foreground">MS: QLUX01</div>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Liệu trình VIP 4 tháng</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Công thức độc quyền</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Tư vấn 1:1 chuyên gia</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Hộp gỗ sang trọng</span>
                </div>
              </div>

              <Button className="w-full bg-red-600 hover:bg-red-700 text-white animate-glow" asChild>
                <a href="https://tongkho.ecoop.vn/search?query=queency" target="_blank" rel="noopener noreferrer">
                  Chọn gói Luxury
                </a>
              </Button>
            </div>
          </div>

          <div className="mt-12 p-6 bg-white/50 rounded-2xl backdrop-blur-sm">
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>Liên hệ đặt hàng: 1900 3165 | Địa chỉ: 4, Lê Tuấn Mậu, Phường 13, Quận 6, Tp.HCM</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
