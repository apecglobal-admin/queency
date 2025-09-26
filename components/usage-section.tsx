import { Clock, Users, AlertTriangle } from "lucide-react"

export function UsageSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-6 mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-balance">
              Cách dùng & <span className="text-gradient">Đối tượng</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="bg-primary p-6 rounded-3xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold mb-3">Hướng dẫn sử dụng</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Làm sạch vùng kín với nước ấm</li>
                      <li>• Thoa một lượng gel vừa đủ</li>
                      <li>• Massage nhẹ nhàng 1-2 phút</li>
                      <li>• Sử dụng 2 lần/ngày (sáng & tối)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-secondary p-6 rounded-3xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent-secondary rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold mb-3">Đối tượng khuyên dùng</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Phụ nữ sau sinh cần phục hồi</li>
                      <li>• Giai đoạn tiền mãn kinh</li>
                      <li>• Cần cải thiện độ ẩm và đàn hồi</li>
                      <li>• Muốn tăng cường sức khỏe vùng kín</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-3xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-yellow-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold mb-3 text-yellow-800">Lưu ý an toàn</h3>
                    <ul className="space-y-2 text-yellow-700">
                      <li>• Không chứa Paraben</li>
                      <li>• Dịu nhẹ cho da nhạy cảm</li>
                      <li>• Ngừng sử dụng nếu có dấu hiệu kích ứng</li>
                      <li>• Tham khảo ý kiến bác sĩ nếu cần</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/elegant-woman-applying-skincare-product-in-bathroo.jpg"
                alt="Cách sử dụng QUEENCY"
                className="w-full rounded-3xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
