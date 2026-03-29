const BlogFooter = () => {
  return (
    <footer className="border-t mt-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-3">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold">MyBlog</h2>
          <p className="text-sm text-muted-foreground mt-3">
            Sharing knowledge about coding, technology, and modern web
            development.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="hover:text-primary cursor-pointer">Home</li>
            <li className="hover:text-primary cursor-pointer">Articles</li>
            <li className="hover:text-primary cursor-pointer">Categories</li>
            <li className="hover:text-primary cursor-pointer">About</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-semibold mb-3">Connect</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="hover:text-primary cursor-pointer">Twitter</li>
            <li className="hover:text-primary cursor-pointer">GitHub</li>
            <li className="hover:text-primary cursor-pointer">YouTube</li>
            <li className="hover:text-primary cursor-pointer">LinkedIn</li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} MyBlog. All rights reserved.
      </div>
    </footer>
  )
}

export default BlogFooter