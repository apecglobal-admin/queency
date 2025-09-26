import { Award, Users, Microscope } from "lucide-react"

export function IntroSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-balance">
              Khoa học & Tự nhiên <span className="text-gradient">Hòa quyện</span>
            </h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
              Queency là giải pháp chăm sóc toàn diện cho vùng kín, không chỉ làm sạch mà còn tái sinh thanh xuân, se
              khít tự tin và giữ lửa yêu thương. Kết quả từ 3 năm nghiên cứu lâm sàng trên 1.000 trường hợp dưới sự dẫn
              dắt của TS. Trần Văn Luyến.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto">
                <Microscope className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-semibold">Nghiên cứu khoa học</h3>
              <p className="text-muted-foreground">3 năm nghiên cứu lâm sàng với 1.000 ca thử nghiệm</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto">
                <Award className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-semibold">Công nghệ độc quyền</h3>
              <p className="text-muted-foreground">Nano Bạc kết hợp tinh hoa thảo dược chuẩn khoa học</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto">
                <Users className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-semibold">Hiệu quả 4-trong-1</h3>
              <p className="text-muted-foreground">Kháng khuẩn • Se khít • Dưỡng ẩm • Tăng hưng phấn</p>
            </div>
          </div>

          <div className="relative">
            <img
              src="/modern-laboratory-research-with-scientists-in-whit.jpg"
              alt="Nghiên cứu khoa học QUEENCY"
              className="w-full rounded-3xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
