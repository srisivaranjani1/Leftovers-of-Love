import React from "react";

export default function Home() {
  return (
      <div
  className="min-h-screen bg-cover bg-center bg-no-repeat px-6 md:px-20 py-10"
  style={{
    backgroundImage:
      "url('https://images.pexels.com/photos/14325742/pexels-photo-14325742.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')",
  }}
>


      <p className="text-gray-700 leading-relaxed">
        Welcome to Leftovers of Love — a collaboration between NGOs, orphanages and volunteers to redistribute leftover food and resources to the children and communities who need it most. We coordinate pickups, deliveries, and events so donors can help efficiently.
      </p>

      <h3 className="mt-4 text-lg font-semibold">Our Mission</h3>
      <p className="text-gray-700 leading-relaxed">
        Provide nutritious meals, support education and create safe spaces for vulnerable children through transparent coordination and volunteer empowerment.
      </p>

      <div className="mt-6 p-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>

          <div className="flex gap-3 flex-wrap">
            <a
              href="/register"
              className="flex-1 text-center py-3 px-4 border-2 border-primary rounded-md font-semibold hover:bg-primary/80 hover:text-white transition"
            >
              Register
            </a>

            <a
              href="#contact"
              className="flex-1 text-center py-3 px-4 bg-accent text-white rounded-md font-semibold hover:opacity-90 transition"
            >
              Contact Us
            </a>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-xl shadow p-6">
          <h4 className="font-semibold mb-2">Orphanage Details</h4>
          <p className="text-sm text-gray-600">
            UDHAVUM KARAGAL — Children: <strong>100</strong>, Elderly:{" "}
            <strong>50</strong>, Disabled: <strong>10</strong>
          </p>

          <ul className="mt-3 text-sm text-gray-700 list-disc list-inside">
            <li>Food support</li>
            <li>Education aid</li>
            <li>Health & medicine drives</li>
          </ul>
        </div>
      </div>

      {/* Gallery Section */}
      <section className="mt-12">
        <h3 className="text-2xl font-bold mb-4">Gallery</h3>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          <img
            src="https://cimages.milaap.org/milaap/image/upload/c_fill,g_faces,h_315,w_420/v1557425159/production/images/campaign/32300/1.crackers_sweets_new_dresses_for_orphan_children_at_seruds_orphanage_in_kurnool_turdqr_1557425161.jpg"
            alt="g1"
            className="w-full h-40 object-cover rounded"
          />

          <img
            src="https://www.globalgiving.org/pfil/25876/ph_25876_92885.jpg"
            alt="g2"
            className="w-full h-40 object-cover rounded"
          />

          <img
            src="https://www.globalgiving.org/pfil/14810/ph_14810_164203.jpg"
            alt="g3"
            className="w-full h-40 object-cover rounded"
          />

          <img
            src="https://www.globalgiving.org/pfil/14810/ph_14810_164203.jpg"
            alt="g4"
            className="w-full h-40 object-cover rounded"
          />
        </div>
      </section>
    </div>
  );
}
