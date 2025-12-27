export default function Payment() {
  return (
    <section className="px-6 py-16 text-center">
      <p className="text-gray-600 mb-6">
        Secure payment via Flutterwave
      </p>

      <a
        href="https://flutterwave.com/pay/pfhn5evcdnlb"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition"
      >
        Pay Now
      </a>
    </section>
  )
}
