import React from 'react';

const NALANDA_LOGO_BASE64 = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjUwIiB2aWV3Qm94PSIwIDAgMjAwIDUwIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJncmFkMiIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMCUiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojRkZGN0U4O3N0b3Atb3BhY2l0eToxIiAvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNENEEyNzY7c3RvcC1b3BhY2l0eToxIiAvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CiAgPHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMzAiIGhlaWdodD0iMzAiIHJ4PSI1IiBmaWxsPSJ1cmwoI2dyYWQyKSIvPgogIDx0ZXh0IHg9IjUwIiB5PSIzNSIgZm9udC1mYW1pbHk9IkludGVyLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI0IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iI0ZGRjdFOCI+CiAgICBOYWxhbmRhCiAgPC90ZXh0Pgo8L3N2Zz4=';

const Footer: React.FC = () => {
  return (
    <footer id="donate" className="bg-nalanda-brown text-nalanda-cream">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
          {/* About */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
             <img src="https://i.ibb.co/rRm2bZBR/nalanda.jpg" alt="Nalanda Foundation Logo" className="h-200 w-500 mb-16" />
            <p className="mb-4">
              Patna, Bihar, India
            </p>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v2.385z"/></svg></a>
              <a href="#" aria-label="Twitter"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.298 1.634 4.212 3.793 4.649-.65.177-1.354.23-2.06.088.621 1.954 2.425 3.379 4.565 3.419-1.77 1.39-3.996 2.215-6.422 2.215-.42 0-.835-.025-1.243-.073 2.289 1.474 5.021 2.34 8.001 2.34 9.608 0 14.885-7.954 14.885-14.885 0-.227-.005-.453-.014-.678.98-.711 1.828-1.599 2.508-2.608z"/></svg></a>
              <a href="#" aria-label="LinkedIn"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.408 6.021-4.252 6.021 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/></svg></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-nalanda-orange">Who We Are</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:underline">About Us</a></li>
              <li><a href="#" className="hover:underline">Events</a></li>
              <li><a href="#" className="hover:underline">Code of Conduct</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-nalanda-orange">What We Do</h4>
            <ul className="space-y-2">
              <li><a href="#programs" className="hover:underline">Our Programs</a></li>
              <li><a href="#" className="hover:underline">Governance</a></li>
              <li><a href="#" className="hover:underline">Blogs and Updates</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-nalanda-orange">What You Can Do</h4>
            <ul className="space-y-2">
              <li><a href="#get-involved" className="hover:underline">Volunteer</a></li>
              <li><a href="#donate" className="hover:underline">Donate</a></li>
              <li><a href="#partners" className="hover:underline">Partner</a></li>
              <li><a href="#" className="hover:underline">FAQ</a></li>
              <li><a href="#" className="hover:underline">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-nalanda-orange/20 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Nalanda Foundation. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;