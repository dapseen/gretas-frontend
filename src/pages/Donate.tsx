import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Heart, CreditCard, RefreshCw, Check, AlertCircle, Gift, ArrowRight } from 'lucide-react'
import { donationApi } from '../lib/api'
import { redirectToCheckout } from '../lib/stripe'

const suggestedAmounts = [10, 25, 50, 100, 250]

const donationSchema = z.object({
  amount: z.number().min(1, 'Please select or enter an amount'),
  donorName: z.string().min(2, 'Please enter your name'),
  donorEmail: z.string().email('Please enter a valid email'),
})

type DonationFormData = z.infer<typeof donationSchema>

export function Donate() {
  const [donationType, setDonationType] = useState<'one_time' | 'recurring'>('one_time')
  const [selectedAmount, setSelectedAmount] = useState<number | null>(25)
  const [customAmount, setCustomAmount] = useState('')
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<DonationFormData>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      amount: 25,
    },
  })
  
  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount)
    setCustomAmount('')
    setValue('amount', amount)
  }
  
  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setCustomAmount(value)
    setSelectedAmount(null)
    const numValue = parseFloat(value)
    if (!isNaN(numValue)) {
      setValue('amount', numValue)
    }
  }
  
  const onSubmit = async (data: DonationFormData) => {
    setSubmitStatus('loading')
    setErrorMessage('')
    
    try {
      // Convert pounds to pence for Stripe
      const amountInPence = Math.round(data.amount * 100)
      
      const response = await donationApi.createCheckout({
        amount: amountInPence,
        donationType,
        donorName: data.donorName,
        donorEmail: data.donorEmail,
      })
      
      // Redirect to Stripe Checkout
      await redirectToCheckout(response.checkoutUrl)
    } catch (error) {
      setSubmitStatus('error')
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.')
    }
  }
  
  const currentAmount = selectedAmount || (customAmount ? parseFloat(customAmount) : 0)
  
  return (
    <>
      {/* Hero Section */}
      <section className="section bg-gradient-to-br from-hope-gold/10 via-warm-white to-hope-blue/10">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-hope-blue/10 text-hope-blue text-sm font-medium mb-6">
              <Heart className="w-4 h-4" />
              Make a Difference Today
            </span>
            <h1 className="text-ink mb-6">
              Your Donation Delivers Hope
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Every pound helps us provide essential items to children and families in need. 
              Your generosity restores dignity and creates lasting change.
            </p>
          </div>
        </div>
      </section>
      
      {/* Donation Form Section */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-radius-lg shadow-lg p-8 lg:p-12">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  {/* Donation Type Toggle */}
                  <div>
                    <label className="block text-sm font-medium text-ink mb-3">
                      Donation Type
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setDonationType('one_time')}
                        className={`flex items-center justify-center gap-3 p-4 rounded-lg border-2 transition-all ${
                          donationType === 'one_time'
                            ? 'border-hope-blue bg-hope-blue/5 text-hope-blue'
                            : 'border-gray-200 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        <CreditCard className="w-5 h-5" />
                        <span className="font-medium">One-time</span>
                        {donationType === 'one_time' && <Check className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDonationType('recurring')}
                        className={`flex items-center justify-center gap-3 p-4 rounded-lg border-2 transition-all ${
                          donationType === 'recurring'
                            ? 'border-hope-blue bg-hope-blue/5 text-hope-blue'
                            : 'border-gray-200 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        <RefreshCw className="w-5 h-5" />
                        <span className="font-medium">Monthly</span>
                        {donationType === 'recurring' && <Check className="w-4 h-4" />}
                      </button>
                    </div>
                    {donationType === 'recurring' && (
                      <p className="mt-2 text-sm text-growth-green">
                        Monthly giving provides reliable support for our programs.
                      </p>
                    )}
                  </div>
                  
                  {/* Amount Selection */}
                  <div>
                    <label className="block text-sm font-medium text-ink mb-3">
                      Select Amount (GBP)
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-4">
                      {suggestedAmounts.map((amount) => (
                        <button
                          key={amount}
                          type="button"
                          onClick={() => handleAmountSelect(amount)}
                          className={`py-3 px-4 rounded-lg border-2 font-medium transition-all ${
                            selectedAmount === amount
                              ? 'border-hope-blue bg-hope-blue text-white'
                              : 'border-gray-200 text-gray-700 hover:border-hope-blue/50'
                          }`}
                        >
                          £{amount}
                        </button>
                      ))}
                    </div>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">£</span>
                      <input
                        type="number"
                        min="1"
                        step="0.01"
                        value={customAmount}
                        onChange={handleCustomAmountChange}
                        placeholder="Other amount"
                        className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                          !selectedAmount && customAmount ? 'border-hope-blue ring-2 ring-hope-blue/20' : 'border-gray-200'
                        } focus:border-hope-blue focus:ring-2 focus:ring-hope-blue/20 outline-none transition-all`}
                      />
                    </div>
                    {errors.amount && (
                      <p className="mt-2 text-sm text-compassion-red">{errors.amount.message}</p>
                    )}
                  </div>
                  
                  {/* Donor Details */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-ink">Your Details</h3>
                    
                    <div>
                      <label htmlFor="donorName" className="block text-sm font-medium text-ink mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="donorName"
                        {...register('donorName')}
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.donorName ? 'border-compassion-red' : 'border-gray-200'
                        } focus:border-hope-blue focus:ring-2 focus:ring-hope-blue/20 outline-none transition-colors`}
                        placeholder="John Doe"
                      />
                      {errors.donorName && (
                        <p className="mt-1 text-sm text-compassion-red">{errors.donorName.message}</p>
                      )}
                    </div>
                    
                    <div>
                      <label htmlFor="donorEmail" className="block text-sm font-medium text-ink mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="donorEmail"
                        {...register('donorEmail')}
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.donorEmail ? 'border-compassion-red' : 'border-gray-200'
                        } focus:border-hope-blue focus:ring-2 focus:ring-hope-blue/20 outline-none transition-colors`}
                        placeholder="john@example.com"
                      />
                      {errors.donorEmail && (
                        <p className="mt-1 text-sm text-compassion-red">{errors.donorEmail.message}</p>
                      )}
                      <p className="mt-1 text-xs text-gray-500">
                        We'll send your donation receipt to this address.
                      </p>
                    </div>
                  </div>
                  
                  {/* Error Message */}
                  {submitStatus === 'error' && (
                    <div className="flex items-center gap-2 p-4 rounded-lg bg-compassion-red/10 text-compassion-red">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <p className="text-sm">{errorMessage}</p>
                    </div>
                  )}
                  
                  {/* Submit Button */}
                  <button 
                    type="submit" 
                    className="btn btn-primary w-full py-4 text-lg"
                    disabled={submitStatus === 'loading' || currentAmount <= 0}
                  >
                    {submitStatus === 'loading' ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Heart className="w-5 h-5" />
                        {donationType === 'recurring' 
                          ? `Donate £${currentAmount || 0}/month`
                          : `Donate £${currentAmount || 0}`
                        }
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                  
                  <p className="text-center text-sm text-gray-500">
                    Secure payment powered by Stripe. Your information is encrypted and secure.
                  </p>
                </form>
              </div>
            </div>
            
            {/* Sidebar - Impact Info */}
            <div className="lg:col-span-2 space-y-8">
              {/* What Your Donation Provides */}
              <div className="bg-warm-white rounded-radius-lg p-8">
                <h3 className="font-heading text-xl text-ink mb-6">Your Impact</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-hope-blue/10 flex items-center justify-center flex-shrink-0">
                      <span className="font-medium text-hope-blue">£10</span>
                    </div>
                    <div>
                      <p className="text-ink font-medium">Basic supplies</p>
                      <p className="text-sm text-gray-600">Provides essential hygiene items for a child</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-hope-blue/10 flex items-center justify-center flex-shrink-0">
                      <span className="font-medium text-hope-blue">£25</span>
                    </div>
                    <div>
                      <p className="text-ink font-medium">Clothing pack</p>
                      <p className="text-sm text-gray-600">Outfits a child with essential clothing</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-hope-blue/10 flex items-center justify-center flex-shrink-0">
                      <span className="font-medium text-hope-blue">£50</span>
                    </div>
                    <div>
                      <p className="text-ink font-medium">First aid kit</p>
                      <p className="text-sm text-gray-600">Medical supplies for a family</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-hope-gold/20 flex items-center justify-center flex-shrink-0">
                      <span className="font-medium text-hope-gold">£100</span>
                    </div>
                    <div>
                      <p className="text-ink font-medium">School supplies</p>
                      <p className="text-sm text-gray-600">Full school kit including uniform</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Donate Items CTA */}
              <div id="items" className="bg-gradient-to-br from-growth-green/10 to-hope-blue/10 rounded-radius-lg p-8">
                <div className="w-14 h-14 rounded-full bg-growth-green/20 flex items-center justify-center mb-4">
                  <Gift className="w-7 h-7 text-growth-green" />
                </div>
                <h3 className="font-heading text-xl text-ink mb-3">Donate Items Instead?</h3>
                <p className="text-gray-600 text-sm mb-4">
                  We also accept donations of clothing, medical supplies, and essential items. 
                  Your unused goods can find a new purpose.
                </p>
                <p className="text-growth-green text-sm font-medium">
                  Item donation form coming soon
                </p>
              </div>
              
              {/* Trust Indicators */}
              <div className="p-6 rounded-radius-lg border border-gray-200">
                <h4 className="font-medium text-ink mb-4">Why Donate With Us</h4>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-growth-green" />
                    85% goes directly to programs
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-growth-green" />
                    Registered charity
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-growth-green" />
                    Full transparency on impact
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-growth-green" />
                    Tax-deductible donation
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
