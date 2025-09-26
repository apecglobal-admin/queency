"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function ActivitiesSection() {
  const activities = [
    {
      image: "/images/business-event.jpg",
      title: "Hội thảo Doanh nhân & Phụ nữ",
      description: "Tham gia các sự kiện uy tín, chia sẻ bí quyết thành công với cộng đồng phụ nữ hiện đại",
    },
    {
      image: "/images/product-presentation.jpg",
      title: "Giới thiệu Sản phẩm",
      description: "Trình bày và chia sẻ về công nghệ nano bạc độc quyền trong sản phẩm QUEENCY",
    },
    {
      image: "/images/vip-ceremony.jpg",
      title: "Lễ Ra mắt",
      description: "Sự kiện ra mắt sản phẩm với sự tham gia của các đối tác và khách hàng VIP",
    },
    {
      image: "/images/product-showcase.jpg",
      title: "Triển lãm Sản phẩm",
      description: "Trưng bày và giới thiệu dòng sản phẩm QUEENCY tại các triển lãm chuyên ngành",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-[#f47eb4] mb-6">Hoạt Động & Sự Kiện</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            QUEENCY tự hào tham gia các hoạt động ý nghĩa, chia sẻ kiến thức và kết nối với cộng đồng phụ nữ Việt Nam
          </p>
        </motion.div>

        {/* Main Activities Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/images/activities-banner.jpg"
              alt="QUEENCY - Tuyệt Phẩm Thiên Nhiên Ban Tặng"
              width={1200}
              height={600}
              className="w-full h-auto"
              priority
            />
          </div>
        </motion.div>

        {/* Activity Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          {activities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group h-full"
            >
              <div className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2 flex h-full flex-col">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={activity.image || "/placeholder.svg"}
                    alt={activity.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-serif text-[#f47eb4] mb-3 group-hover:text-accent transition-colors">
                    {activity.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {activity.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Promotional Standees */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20"
        >
          <h3 className="text-3xl font-serif text-[#f47eb4] text-center mb-12">Vật Liệu Truyền Thông</h3>
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="relative inline-block rounded-xl overflow-hidden shadow-xl">
                <Image
                  src="/images/standee-classic.jpg"
                  alt="QUEENCY Standee - Bí quyết nắm giữ thanh xuân"
                  width={300}
                  height={800}
                  className="w-auto h-96 object-cover"
                />
              </div>
              <p className="mt-4 text-muted-foreground">Standee Truyền Thống</p>
            </div>
            <div className="text-center">
              <div className="relative inline-block rounded-xl overflow-hidden shadow-xl">
                <Image
                  src="/images/standee-elegant.jpg"
                  alt="QUEENCY Standee - Tuyệt phẩm thiên nhiên ban tặng"
                  width={300}
                  height={800}
                  className="w-auto h-96 object-cover"
                />
              </div>
              <p className="mt-4 text-muted-foreground">Standee Cao Cấp</p>
            </div>
          </div>
        </motion.div> */}
      </div>
    </section>
  )
}
