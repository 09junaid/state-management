export default function Footer() {
  return (
<main className="relative min-h-screen flex flex-col">
      <div className="absolute bottom-0 left-0 right-0">
    <footer className="mx-auto bg-gray-100 text-gray-700 py-6">

      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">&copy; {new Date().getFullYear()} MyWebsite. All rights reserved.</p>

          <div className="flex space-x-4 mt-3 md:mt-0">
            <a href="/" className="hover:text-blue-600 text-sm">Home</a>
            <a href="/about" className="hover:text-blue-600 text-sm">About</a>
            <a href="/contact" className="hover:text-blue-600 text-sm">Contact</a>
            <a href="/privacy" className="hover:text-blue-600 text-sm">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
      </div>

       </main>
  )
}
