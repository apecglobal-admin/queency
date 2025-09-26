import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQSection() {
  const faqs = [
    {
      question: "QUEENCY có an toàn không? Có gây kích ứng không?",
      answer:
        "QUEENCY được sản xuất theo tiêu chuẩn cGMP và ISO 13485, không chứa Paraben, dịu nhẹ cho da nhạy cảm. Sản phẩm đã được thử nghiệm lâm sàng trên 1.000 trường hợp và được Bộ Y tế cấp số công bố.",
    },
    {
      question: "Sử dụng bao lâu thì thấy hiệu quả?",
      answer:
        "Thông thường sau 1-2 tuần sử dụng bạn sẽ cảm thấy vùng kín sạch sẽ, giảm mùi khó chịu. Sau 1-3 tháng sẽ thấy rõ hiệu quả se khít và hồng hào. Để duy trì hiệu quả tốt nhất, nên sử dụng đều đặn.",
    },
    {
      question: "Có thể sử dụng khi đang điều trị bệnh phụ khoa không?",
      answer:
        "Nên tham khảo ý kiến bác sĩ trước khi sử dụng nếu bạn đang trong quá trình điều trị. QUEENCY có thể hỗ trợ quá trình phục hồi nhưng không thay thế việc điều trị y khoa.",
    },
    {
      question: "Có thể kết hợp với các sản phẩm chăm sóc khác không?",
      answer:
        "QUEENCY có thể kết hợp với các sản phẩm vệ sinh phụ nữ khác. Tuy nhiên, nên sử dụng QUEENCY trước, sau đó mới sử dụng các sản phẩm khác để đảm bảo hiệu quả tốt nhất.",
    },
    {
      question: "Sản phẩm có phù hợp với mọi độ tuổi không?",
      answer:
        "QUEENCY phù hợp với phụ nữ từ 18 tuổi trở lên, đặc biệt hiệu quả cho phụ nữ sau sinh, tiền mãn kinh hoặc cần cải thiện sức khỏe vùng kín.",
    },
    {
      question: "Mua QUEENCY ở đâu chính hãng?",
      answer:
        "Bạn có thể mua QUEENCY chính hãng tại website chính thức, các sàn thương mại điện tử như Shopee, Lazada, hoặc tại các phòng khám phụ khoa, spa, và chuỗi nhà thuốc uy tín.",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-6 mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-balance">
              Câu hỏi <span className="text-gradient">Thường gặp</span>
            </h2>
            <p className="text-lg text-muted-foreground">Giải đáp những thắc mắc phổ biến về QUEENCY</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white rounded-2xl px-6 border-0 shadow-sm"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
