import { Shield, Award, CheckCircle } from "lucide-react"

export function TrustBadges() {
  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Chứng nhận <span className="text-gradient">Pháp lý</span> & Sản xuất
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Số công bố TBYT</h3>
              <p className="text-sm text-muted-foreground mb-2">Loại B: 240001519/PCBB-HCM</p>
              <p className="text-xs text-muted-foreground">Được Bộ Y tế chứng nhận an toàn</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Nhà máy MEDISTAR</h3>
              <p className="text-sm text-muted-foreground mb-2">ISO 13485 • cGMP</p>
              <p className="text-xs text-muted-foreground">Tiêu chuẩn xuất khẩu Hoa Kỳ (FDA)</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Đơn vị chịu trách nhiệm</h3>
              <p className="text-sm text-muted-foreground mb-2">Tập đoàn Dược KLT</p>
              <p className="text-xs text-muted-foreground">Sức khỏe & Sắc đẹp</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
