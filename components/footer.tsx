import { Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                    <img
                      src="/images/logo.png"
                      alt="QUEENCY - Gel bôi phụ khoa"
                      className="h-16 w-auto drop-shadow-lg"
                    />
                  </div>
                </div>
              </div>
              <p className="text-gray-300 text-sm">Se khít thanh xuân, giữ lửa yêu thương</p>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Liên hệ</h4>
              <div className="space-y-3 text-sm text-gray-300">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4" />
                  <span>1900 3165</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4" />
                  <span>info@queency.vn</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5" />
                  <span>
                    Số 4, Lê Tuấn Mậu
                    <br />
                    Phú Lâm, TP.HCM
                  </span>
                </div>
              </div>
            </div>

            {/* Legal */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Pháp lý</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <p>Số ĐKDN: 0123456789</p>
                <p>Số công bố: 240001519/PCBB-HCM</p>
                <p>Ngày cấp: 25/09/2025</p>
              </div>
            </div>

            {/* Company */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Công ty</h4>
              <div className="text-sm text-gray-300">
                <p className="font-medium mb-2">CÔNG TY CỔ PHẦN</p>
                <p>TẬP ĐOÀN KINH TẾ</p>
                <p>APEC GLOBAL</p>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="border-t border-gray-700 pt-8">
            <div className="text-xs text-gray-400 space-y-2">
              <p>
                <strong>Tuyên bố miễn trừ:</strong> Sản phẩm này không phải là thuốc và không có tác dụng thay thế thuốc
                chữa bệnh. Hiệu quả có thể khác nhau tùy theo cơ địa từng người.
              </p>
              <p>
                <strong>Cảnh báo:</strong> Đọc kỹ hướng dẫn sử dụng trước khi dùng. Tránh xa tầm tay trẻ em. Bảo quản
                nơi khô ráo, thoáng mát.
              </p>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 pt-6 mt-6 text-center">
            <p className="text-sm text-gray-400">© 2025 QUEENCY. Tất cả quyền được bảo lưu.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
