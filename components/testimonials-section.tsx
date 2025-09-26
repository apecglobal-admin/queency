import { Star, Quote } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Chị Minh Anh",
      age: "32 tuổi",
      profession: "Nhân viên văn phòng",
      rating: 5,
      content:
        "Sau 2 tuần sử dụng, tôi cảm thấy vùng kín sạch sẽ và thoải mái hơn rất nhiều. Sản phẩm thực sự hiệu quả!",
      verified: true,
    },
    {
      name: "Chị Thu Hương",
      age: "28 tuổi",
      profession: "Mẹ bỉm sữa",
      rating: 5,
      content: "Sau sinh tôi gặp nhiều vấn đề, nhưng QUEENCY đã giúp tôi lấy lại sự tự tin. Rất đáng để thử!",
      verified: true,
    },
    {
      name: "Chị Lan Phương",
      age: "45 tuổi",
      profession: "Giáo viên",
      rating: 5,
      content: "Tuổi tiền mãn kinh khiến tôi khó chịu, nhưng gel này đã cải thiện đáng kể. Cảm ơn QUEENCY!",
      verified: true,
    },
  ]

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-balance">
              Khách hàng <span className="text-gradient">Yêu thích</span>
            </h2>
            <p className="text-lg text-muted-foreground">Hàng nghìn phụ nữ đã tin tưởng và lựa chọn QUEENCY</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-3xl shadow-lg relative">
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <Quote className="w-4 h-4 text-white" />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground mb-6 italic">"{testimonial.content}"</p>

                {/* Author */}
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.age} • {testimonial.profession}
                    </p>
                  </div>
                  {testimonial.verified && (
                    <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Đã xác minh</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
