export default function Features() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 space-y-20">

        {/* Section 1 - Illustration + Text */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Illustration */}
          <div className="flex justify-center">
            <img
              src="/pana.png"
              alt="Illustration"
              className="w-full max-w-md"
            />
          </div>

          {/* Right Text */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              How to design your site footer like we did
            </h2>
            <p className="mt-4 text-gray-600">
              Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor,
              augue nec tincidunt molestie, massa nunc varius arcu, at
              scelerisque erat elit a magna. Vivamus nec dui.
            </p>
            <button className="mt-6 bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700">
              Learn More
            </button>
          </div>
        </div>

        {/* Section 2 - Testimonial Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start bg-gray-50 p-8 rounded-xl shadow-sm">
          {/* Left Image / Card */}
          <div className="flex justify-center">
            <img
              src="/image 9.png"
              alt="Customer Logo"
              className="rounded-lg shadow-md"
            />
          </div>

          {/* Right Testimonial */}
          <div>
           <p className="text-lg text-gray-600 leading-relaxed">
              Maecenas dignissim justo eget nulla rutrum molestie. Maecenas
              lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu
              enim metus. Vivamus sed libero ornare, tristique quam in, gravida
              enim. Nulla ut molestie arcu. Nulla facilisi. Suspendisse potenti.
              Quisque malesuada ullamcorper ipsum, sit amet feugiat felis
              placerat eget. 
            </p>
            {/* Name + Role */}
            <div className="mt-6">
              <h3 className="font-semibold text-gray-800">Tim Smith</h3>
              <p className="text-sm text-gray-500">
                British Dragon Boat Racing Association
              </p>
            </div>

            {/* Logos as single image */}
            <div className="mt-6 flex items-center gap-4">
              <img
                src="/Frame 10.png"
                alt="Customer Logos"
                className="h-12 object-contain"
              />
              <button className="text-green-600 font-medium hover:underline">
                Meet all customers →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
