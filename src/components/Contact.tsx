import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Phone, Mail, User } from "lucide-react";

const contacts = [
  {
    name: "Mokhan Singh",
    phone: "+91 9911949479",
    emails: ["sushilagzb188@gmail.com"],
  },
  {
    name: "Om Raghuvanshii",
    phone: "+91 9718937788",
    emails: ["omomraghuvanshi@gmail.com", "sas.pvcdoors6@gmail.com"],
  },
  {
    name: "Utsav Raghuvanshi",
    phone: "+91 8800180958",
    emails: [],
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Get In Touch
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to transform your space? Contact us today for a consultation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
          {contacts.map((contact, index) => (
            <Card
              key={index}
              className="border-border bg-card hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl text-card-foreground">
                  {contact.name}
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground"></CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/5 group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-base">{contact.phone}</span>
                </a>

              
                {contact.emails &&
                  contact.emails.map((email, emailIndex) => (
                    <a
                      key={emailIndex}
                      href={`mailto:${email}`}
                      className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/5 group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                      
                        <Mail className="w-5 h-5" />
                      </div>
                      <span className="font-medium text-sm break-all">
                        {email}
                      </span>
                    </a>
                  ))}
              </CardContent>
            </Card>
          ))}
        </div>

       
        <Card className="border-2 border-accent/20 bg-accent/5 max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-foreground">
              Business Email
            </CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <a
              href="mailto:sas.pvcdoors6@gmail.com"
              className="flex items-center gap-3 text-foreground hover:text-accent transition-colors group text-lg"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center transition-colors">
                <Mail className="w-6 h-6 text-accent" />
              </div>
              {/* <span className="font-semibold">sas.pvcdoors6@gmail.com</span> */}
            </a>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
