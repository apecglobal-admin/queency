import { Clock, Flower, Heart } from "lucide-react"

export function TimelineSection() {
  const phases = [
    {
      period: "Tuần 1-2",
      title: "Làm sạch & Cân bằng",
      description: "Giảm mùi khó chịu, kháng khuẩn và cân bằng pH tự nhiên",
      icon: Clock,
      color: "bg-blue-500",
    },
    {
      period: "Tháng 1-3",
      title: "Se khít & Hồng hào",
      description: "Se khít vùng kín, hồng hào tự nhiên, giảm khô rát, kích thích collagen",
      icon: Flower,
      color: "bg-pink-500",
    },
    {
      period: "Duy trì lâu dài",
      title: "Tự tin & Hạnh phúc",
      description: "Duy trì sức khỏe ổn định, tự tin trong cuộc sống, hạnh phúc bền vững",
      icon: Heart,
      color: "bg-purple-500",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-6 mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-balance">
              Vòng đời <span className="text-gradient">Hiệu quả</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Theo dõi hành trình chăm sóc và phục hồi của bạn qua từng giai đoạn
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-16 bottom-16 w-0.5 bg-gradient-to-b from-blue-500 via-pink-500 to-purple-500 hidden md:block" />

            <div className="space-y-12">
              {phases.map((phase, index) => (
                <div key={index} className="relative flex items-start gap-8">
                  {/* Icon */}
                  <div
                    className={`w-16 h-16 ${phase.color} rounded-2xl flex items-center justify-center text-white flex-shrink-0 relative z-10`}
                  >
                    <phase.icon className="w-8 h-8" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-white p-6 rounded-3xl shadow-lg">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-sm font-semibold text-[#f47eb4] bg-primary px-3 py-1 rounded-full">
                        {phase.period}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold mb-3">{phase.title}</h3>
                    <p className="text-muted-foreground">{phase.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
