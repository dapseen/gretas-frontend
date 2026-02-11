import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

export function Contact() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })
  
  const onSubmit = async (_data: ContactFormData) => {
    setSubmitStatus('loading')
    
    try {
      // For MVP, just simulate success
      // In production, this would call the API
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // const response = await contactApi.submit(_data)
      
      setSubmitStatus('success')
      reset()
    } catch {
      setSubmitStatus('error')
    }
  }
  
  return (
    <>
      {/* Hero Section */}
      <section className="section bg-gradient-to-br from-hope-blue/10 via-warm-white to-growth-green/10">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-ink mb-6">Get in Touch</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Have questions about donating, volunteering, or our work? We'd love to hear from you.
            </p>
          </div>
        </div>
      </section>
      
      {/* Contact Form & Info */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h2 className="text-ink mb-8">Contact Information</h2>
              
              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-hope-blue/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-hope-blue" />
                  </div>
                  <div>
                    <h4 className="font-medium text-ink mb-1">Email</h4>
                    <a 
                      href="mailto:hello@gretashope.org" 
                      className="text-hope-blue hover:text-deep-blue transition-colors"
                    >
                      hello@gretashope.org
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-hope-blue/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-hope-blue" />
                  </div>
                  <div>
                    <h4 className="font-medium text-ink mb-1">Phone</h4>
                    <a 
                      href="tel:+441234567890" 
                      className="text-hope-blue hover:text-deep-blue transition-colors"
                    >
                      +44 123 456 7890
                    </a>
                    <p className="text-sm text-gray-500 mt-1">Mon-Fri, 9am-5pm GMT</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-hope-blue/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-hope-blue" />
                  </div>
                  <div>
                    <h4 className="font-medium text-ink mb-1">Address</h4>
                    <p className="text-gray-600">
                      London, United Kingdom
                    </p>
                  </div>
                </div>
              </div>
              
              {/* FAQ Teaser */}
              <div className="p-6 rounded-radius-card bg-warm-white">
                <h4 className="font-heading text-lg text-ink mb-2">Frequently Asked Questions</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Find answers to common questions about donations, volunteering, and our work.
                </p>
                <p className="text-hope-blue text-sm font-medium">FAQ page coming soon</p>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-radius-lg shadow-lg p-8 lg:p-12">
                <h2 className="text-ink mb-2">Send Us a Message</h2>
                <p className="text-gray-600 mb-8">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
                
                {submitStatus === 'success' ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-growth-green/10 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-8 h-8 text-growth-green" />
                    </div>
                    <h3 className="text-xl font-heading text-ink mb-2">Message Sent!</h3>
                    <p className="text-gray-600 mb-6">
                      Thank you for reaching out. We'll get back to you soon.
                    </p>
                    <button 
                      onClick={() => setSubmitStatus('idle')}
                      className="btn btn-secondary"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-ink mb-2">
                          Your Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          {...register('name')}
                          className={`w-full px-4 py-3 rounded-lg border ${
                            errors.name ? 'border-compassion-red' : 'border-gray-200'
                          } focus:border-hope-blue focus:ring-2 focus:ring-hope-blue/20 outline-none transition-colors`}
                          placeholder="John Doe"
                        />
                        {errors.name && (
                          <p className="mt-1 text-sm text-compassion-red">{errors.name.message}</p>
                        )}
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-ink mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          {...register('email')}
                          className={`w-full px-4 py-3 rounded-lg border ${
                            errors.email ? 'border-compassion-red' : 'border-gray-200'
                          } focus:border-hope-blue focus:ring-2 focus:ring-hope-blue/20 outline-none transition-colors`}
                          placeholder="john@example.com"
                        />
                        {errors.email && (
                          <p className="mt-1 text-sm text-compassion-red">{errors.email.message}</p>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-ink mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        {...register('subject')}
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.subject ? 'border-compassion-red' : 'border-gray-200'
                        } focus:border-hope-blue focus:ring-2 focus:ring-hope-blue/20 outline-none transition-colors`}
                        placeholder="How can we help?"
                      />
                      {errors.subject && (
                        <p className="mt-1 text-sm text-compassion-red">{errors.subject.message}</p>
                      )}
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-ink mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={6}
                        {...register('message')}
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.message ? 'border-compassion-red' : 'border-gray-200'
                        } focus:border-hope-blue focus:ring-2 focus:ring-hope-blue/20 outline-none transition-colors resize-none`}
                        placeholder="Tell us more about your inquiry..."
                      />
                      {errors.message && (
                        <p className="mt-1 text-sm text-compassion-red">{errors.message.message}</p>
                      )}
                    </div>
                    
                    {submitStatus === 'error' && (
                      <div className="flex items-center gap-2 p-4 rounded-lg bg-compassion-red/10 text-compassion-red">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <p className="text-sm">Something went wrong. Please try again later.</p>
                      </div>
                    )}
                    
                    <button 
                      type="submit" 
                      className="btn btn-primary w-full sm:w-auto"
                      disabled={submitStatus === 'loading'}
                    >
                      {submitStatus === 'loading' ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
