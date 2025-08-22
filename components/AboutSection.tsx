import { Heart, Users, Award, MapPin } from "lucide-react"

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-muted/20 scroll-mt-16 md:scroll-mt-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-foreground">
            About Children of Christ
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A trusted 501(c)(3) nonprofit organization serving families in need throughout Phoenix, Arizona since our founding.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 md:p-12 mb-12 border border-primary/10">
          <div className="text-center">
            <Heart className="h-12 w-12 text-accent mx-auto mb-6" />
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Our Mission</h3>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto">
              Everyone is a child of Christ. Our mission is to use the resources available to us—gifts, donations, time, and faith—to serve our neighbors and uplift our community in the spirit of Christ's love.
            </p>
          </div>
        </div>

        {/* Impact Stats & Features */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-12">
          <div className="bg-card rounded-xl p-6 text-center shadow-lg border border-border">
            <Users className="h-10 w-10 text-primary mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-foreground mb-2">Community Impact</h4>
            <p className="text-muted-foreground text-sm">
              Supporting families through our needs-based application process with essential goods and resources.
            </p>
          </div>
          
          <div className="bg-card rounded-xl p-6 text-center shadow-lg border border-border">
            <Award className="h-10 w-10 text-primary mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-foreground mb-2">501(c)(3) Certified</h4>
            <p className="text-muted-foreground text-sm">
              All donations are tax-deductible to the fullest extent allowed by law.
            </p>
          </div>
          
          <div className="bg-card rounded-xl p-6 text-center shadow-lg border border-border">
            <MapPin className="h-10 w-10 text-primary mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-foreground mb-2">Phoenix Based</h4>
            <p className="text-muted-foreground text-sm">
              Proudly serving the greater Phoenix area with local outreach and community support.
            </p>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-card rounded-2xl p-8 md:p-10 shadow-lg border border-border">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Get In Touch</h3>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Organization Details</h4>
                <div className="space-y-1 text-muted-foreground">
                  <p><strong>EIN:</strong> 99-2902695</p>
                  <p><strong>Status:</strong> 501(c)(3) Nonprofit Organization</p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-foreground mb-2">Mailing Address</h4>
                <div className="text-muted-foreground">
                  <p>22039 N 24th Ave</p>
                  <p>Phoenix, AZ 85027</p>
                </div>
              </div>
            </div>
            
            <div className="bg-muted/30 rounded-xl p-6">
              <blockquote className="text-center">
                <p className="text-lg font-medium text-foreground mb-4 italic">
                  "For I was hungry and you gave me something to eat, I was thirsty and you gave me something to drink..."
                </p>
                <cite className="text-accent font-semibold">— Matthew 25:35</cite>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
