import { Globe, Store } from "lucide-react"

export function DistributionSection() {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-balance">
              Kênh <span className="text-gradient">Phân phối</span>
            </h2>
            <p className="text-lg text-muted-foreground">QUEENCY có mặt tại nhiều kênh uy tín trên toàn quốc</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-3xl shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Globe className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold mb-3">Kênh Digital</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Website chính thức</li>
                      <li>• Shopee Mall</li>
                      <li>• Lazada Official Store</li>
                      <li>• Fanpage & Zalo Official</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Store className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold mb-3">Kênh Offline</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Phòng khám phụ khoa</li>
                      <li>• Spa & Thẩm mỹ viện</li>
                      <li>• Chuỗi nhà thuốc uy tín</li>
                      <li>• Showroom chính hãng</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/modern-pharmacy-and-spa-distribution-network.jpg"
                alt="Kênh phân phối QUEENCY"
                className="w-full rounded-3xl shadow-xl"
              />
            </div>
          </div>

          {/* Partner Logos Placeholder */}
          <div className="text-center space-y-8">
            <h3 className="font-serif text-2xl font-semibold">Đối tác tin cậy</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
              <div className="bg-white p-4 rounded-2xl shadow-sm">
                <img src="/pharmacy-chain-logo.jpg" alt="Nhà thuốc đối tác" className="w-full h-12 object-contain" />
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm">
                <img src="/spa-chain-logo.jpg" alt="Spa đối tác" className="w-full h-12 object-contain" />
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm">
                <img src="/clinic-logo.jpg" alt="Phòng khám đối tác" className="w-full h-12 object-contain" />
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm">
                <img src="/beauty-center-logo.jpg" alt="Trung tâm làm đẹp" className="w-full h-12 object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
