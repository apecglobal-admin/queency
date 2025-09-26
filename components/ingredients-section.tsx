import { Leaf, Zap, Droplets, Heart } from "lucide-react"

export function IngredientsSection() {
  const ingredients = [
    {
      name: "Trầu không",
      benefit: "Kháng khuẩn & khử mùi",
      icon: Leaf,
      color: "text-green-600",
    },
    {
      name: "Thạch lựu & Dâm bụt",
      benefit: "Hồng hào & trẻ hóa",
      icon: Heart,
      color: "text-pink-600",
    },
    {
      name: "Nghệ đen & Quế chi",
      benefit: "Lưu thông & ấm áp",
      icon: Zap,
      color: "text-orange-600",
    },
    {
      name: "Vitamin E & Panthenol",
      benefit: "Dưỡng ẩm & giảm khô rát",
      icon: Droplets,
      color: "text-blue-600",
    },
  ]

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-balance">
              Bộ ba <span className="text-gradient">Quyền lực</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Sự kết hợp hoàn hảo giữa tinh hoa thảo dược thiên nhiên và công nghệ Nano đột phá
            </p>
          </div>

          {/* Herbal Ingredients */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {ingredients.map((ingredient, index) => (
              <div key={index} className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-xl transition-shadow">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mb-4 ${ingredient.color}`}
                >
                  <ingredient.icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-semibold mb-2">{ingredient.name}</h3>
                <p className="text-muted-foreground text-sm">{ingredient.benefit}</p>
              </div>
            ))}
          </div>

          {/* Nano Technology */}
          <div className="bg-gradient-accent rounded-3xl p-8 md:p-12 text-white mb-16">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <h3 className="font-serif text-2xl md:text-3xl font-bold">Công nghệ Nano đột phá</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full" />
                    <span>Thẩm thấu sâu vào tế bào</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full" />
                    <span>Tác dụng nhanh chóng</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full" />
                    <span>Bảo vệ 24 giờ liên tục</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img src="/nano-particles-penetrating-cells-scientific-illust.jpg" alt="Công nghệ Nano" className="w-full rounded-2xl" />
              </div>
            </div>
          </div>

          {/* 4 Effects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="font-semibold mb-2">Kháng khuẩn</h4>
              <p className="text-sm text-muted-foreground">Làm sạch sâu</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-pink-600" />
              </div>
              <h4 className="font-semibold mb-2">Se khít</h4>
              <p className="text-sm text-muted-foreground">Hồng hào tự nhiên</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Droplets className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="font-semibold mb-2">Dưỡng ẩm</h4>
              <p className="text-sm text-muted-foreground">Mềm mại êm dịu</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="font-semibold mb-2">Tăng hưng phấn</h4>
              <p className="text-sm text-muted-foreground">Thăng hoa cảm xúc</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
