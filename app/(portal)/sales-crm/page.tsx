"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useMemo, useState } from "react"
import { QRCodeSVG } from 'qrcode.react'
import { Copy, Check, Share2 } from 'lucide-react'

type Row = {
  product: string
  qty: number
  id: string
  customer: string
  phone: string
  email?: string
  total?: string
  status: "Pitching" | "Closed" | "Pending" | "Canceled" | "Paid"
  state?: string
  city?: string
  address?: string
  pin?: string
}

const initialProspectus: Row[] = [
  {
    product: "Product101",
    qty: 2,
    id: "C930",
    customer: "Temp temp",
    phone: "1234567890",
    email: "abc@gmail.com",
    status: "Pitching",
  },
  {
    product: "",
    qty: 2,
    id: "C931",
    customer: "Temp temp",
    phone: "1234567890",
    email: "abc@gmail.com",
    status: "Closed",
  },
  {
    product: "Product101",
    qty: 2,
    id: "C932",
    customer: "Temp temp",
    phone: "1234567890",
    email: "abc@gmail.com",
    status: "Pitching",
  },
  {
    product: "Product101",
    qty: 2,
    id: "C933",
    customer: "Temp temp",
    phone: "1234567890",
    email: "abc@gmail.com",
    status: "Canceled",
  },
]

const sampleSold: Row[] = [
  {
    product: "Product101",
    qty: 2,
    id: "C934",
    customer: "John Doe",
    phone: "9876543210",
    total: "₹ 6,790",
    status: "Pending",
  },
  {
    product: "Product102",
    qty: 1,
    id: "C935",
    customer: "Jane Smith",
    phone: "9876543211",
    total: "₹ 3,395",
    status: "Pending",
  },
  {
    product: "Product101",
    qty: 3,
    id: "C936",
    customer: "Mike Johnson",
    phone: "9876543212",
    total: "₹ 10,185",
    status: "Pending",
  },
]

export default function SalesCrmPage() {
  const [tab, setTab] = useState<"prospectus" | "sold">("prospectus")
  const [prospectus, setProspectus] = useState<Row[]>(initialProspectus)
  const [sold, setSold] = useState<Row[]>(sampleSold)
  const [editingEntry, setEditingEntry] = useState<Row | null>(null)
  const [paymentDialog, setPaymentDialog] = useState<{open: boolean, entry: Row | null}>({open: false, entry: null})
  
  const grandTotal = useMemo(() => {
    return sold.reduce((acc, r) => acc + (r.total ? Number(r.total.replace(/[₹ ,]/g, "")) : 0), 0)
  }, [sold])

  const generateId = () => {
    const allIds = [...prospectus, ...sold].map(r => parseInt(r.id.replace('C', '')))
    const maxId = allIds.length > 0 ? Math.max(...allIds) : 930
    return `C${maxId + 1}`
  }

  const addNewEntry = (newEntry: Omit<Row, 'id'>) => {
    const entry: Row = {
      ...newEntry,
      id: generateId()
    }
    
    if (newEntry.status === "Closed") {
      // Add to sold with total calculation
      const soldEntry: Row = {
        ...entry,
        total: `₹ ${(newEntry.qty * 3395).toLocaleString()}`,
        status: "Pending"
      }
      setSold(prev => [soldEntry, ...prev])
    } else {
      setProspectus(prev => [entry, ...prev])
    }
  }

  const updateEntry = (updatedEntry: Row) => {
    const { id, status } = updatedEntry
    
    // Remove from both arrays first
    const newProspectus = prospectus.filter(r => r.id !== id)
    const newSold = sold.filter(r => r.id !== id)
    
    if (status === "Closed") {
      // Move to sold with total calculation
      const soldEntry: Row = {
        ...updatedEntry,
        total: `₹ ${(updatedEntry.qty * 3395).toLocaleString()}`,
        status: "Pending"
      }
      setSold([soldEntry, ...newSold])
      setProspectus(newProspectus)
    } else {
      // Update in prospectus
      setProspectus([updatedEntry, ...newProspectus.filter(r => r.id !== id)])
    }
    
    setEditingEntry(null)
  }

  const handleEdit = (entry: Row) => {
    setEditingEntry(entry)
  }

  const handlePayment = (entry: Row) => {
    setPaymentDialog({open: true, entry})
  }

  const markAsPaid = (entryId: string) => {
    setSold(prev => prev.map(entry => 
      entry.id === entryId ? { ...entry, status: "Paid" } : entry
    ))
    setPaymentDialog({open: false, entry: null})
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-balance">Sales CRM</h1>
        <p className="text-sm text-muted-foreground">Track prospects and sales.</p>
      </div>

      <Card className="rounded-3xl bg-muted/40">
        <CardHeader className="pb-0">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex-1 w-full sm:max-w-xl">
              <div className="rounded-full bg-card shadow-sm px-4 py-2 flex items-center gap-3">
                <Input
                  className="border-0 shadow-none focus-visible:ring-0"
                  placeholder="Search Products, category, and so on..."
                />
                <Button variant="ghost" size="icon" className="rounded-full">
                  🔍
                </Button>
              </div>
            </div>
            <Button className="w-full sm:w-auto bg-brand text-primary-foreground rounded-lg">Explore</Button>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <Tabs value={tab} onValueChange={(v) => setTab(v as any)} className="w-full">
            <TabsList className="w-full grid grid-cols-2 rounded-none border-b bg-transparent p-0">
              <TabsTrigger
                value="prospectus"
                className="rounded-none border-r data-[state=active]:border-b-2 data-[state=active]:border-brand data-[state=active]:text-foreground"
              >
                Prospectus
              </TabsTrigger>
              <TabsTrigger
                value="sold"
                className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-brand data-[state=active]:text-foreground"
              >
                Sold
              </TabsTrigger>
            </TabsList>

            <TabsContent value="prospectus" className="mt-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-card">
                      {["Product Name", "Quantity", "ID", "Customer Name", "Contact Number", "Email", "", "Status"].map(
                        (h) => (
                          <th key={h} className="px-3 py-3 text-left font-semibold">
                            {h}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody className="align-middle">
                    {prospectus.map((r, i) => (
                      <tr key={i} className="border-b last:border-0">
                        <td className="px-3 py-3">
                          <div className="rounded-md bg-muted px-3 py-2 inline-block min-w-28 text-center">
                            {r.product || "—"}
                          </div>
                        </td>
                        <td className="px-3 py-3">{r.qty}</td>
                        <td className="px-3 py-3">{r.id}</td>
                        <td className="px-3 py-3">{r.customer}</td>
                        <td className="px-3 py-3">{r.phone}</td>
                        <td className="px-3 py-3">{r.email}</td>
                        <td className="px-3 py-3">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="rounded-full bg-transparent"
                            onClick={() => handleEdit(r)}
                          >
                            Edit
                          </Button>
                        </td>
                        <td className="px-3 py-3">
                          <StatusPill status={r.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 flex justify-center">
                <NewEntryDialog onAddEntry={addNewEntry} />
              </div>
            </TabsContent>

            <TabsContent value="sold" className="mt-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-card">
                      {["Product Name", "Quantity", "ID", "Customer Details", "Total Price", "Pay", "Status"].map(
                        (h) => (
                          <th key={h} className="px-3 py-3 text-left font-semibold">
                            {h}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody className="align-middle">
                    {sold.map((r, i) => (
                      <tr key={i} className="border-b last:border-0">
                        <td className="px-3 py-3">
                          <div className="rounded-md bg-muted px-3 py-2 inline-block min-w-28 text-center">
                            {r.product}
                          </div>
                        </td>
                        <td className="px-3 py-3">{r.qty}</td>
                        <td className="px-3 py-3">{r.id}</td>
                        <td className="px-3 py-3">
                          <div className="space-y-1">
                            <div className="font-medium">{r.customer}</div>
                            <div className="text-xs text-muted-foreground">{r.phone}</div>
                            {r.email && <div className="text-xs text-muted-foreground">{r.email}</div>}
                          </div>
                        </td>
                        <td className="px-3 py-3 font-semibold">{r.total}</td>
                        <td className="px-3 py-3">
                          {r.status === "Pending" ? (
                            <Button 
                              size="sm" 
                              className="rounded-full bg-danger text-primary-foreground"
                              onClick={() => handlePayment(r)}
                            >
                              Pay
                            </Button>
                          ) : (
                            <Badge className="rounded-full bg-success text-primary-foreground">Paid</Badge>
                          )}
                        </td>
                        <td className="px-3 py-3">
                          <StatusPill status={r.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-6">
                <div className="text-lg font-semibold">
                  Grand Total <span className="text-brand">₹ {grandTotal.toLocaleString()} /-</span>
                </div>
                <Button className="rounded-full bg-accent-strong text-primary-foreground px-8">
                  Bulk Pay
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Edit Entry Dialog */}
      {editingEntry && (
        <NewEntryDialog 
          onAddEntry={updateEntry}
          editingEntry={editingEntry}
          onClose={() => setEditingEntry(null)}
        />
      )}

      {/* Payment Dialog */}
      {paymentDialog.entry && (
        <PaymentDialog 
          entry={paymentDialog.entry}
          open={paymentDialog.open}
          onOpenChange={(open) => setPaymentDialog({open, entry: open ? paymentDialog.entry : null})}
          onPaymentComplete={markAsPaid}
        />
      )}
    </div>
  )
}

function StatusPill({ status }: { status: Row["status"] }) {
  if (status === "Closed" || status === "Paid") {
    return <span className="pill-success">{status}</span>
  }
  if (status === "Canceled") {
    return <span className="pill-danger">{status}</span>
  }
  if (status === "Pending") {
    return <span className="pill-warning">{status}</span>
  }
  return <span className="pill-warning">Pitching</span>
}

interface NewEntryDialogProps {
  onAddEntry: (entry: Row) => void
  editingEntry?: Row | null
  onClose?: () => void
}

function NewEntryDialog({ onAddEntry, editingEntry, onClose }: NewEntryDialogProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    product: "",
    qty: 1,
    customer: "",
    phone: "",
    email: "",
    state: "",
    city: "",
    address: "",
    pin: "",
    status: "Pitching" as Row["status"]
  })

  // Initialize form when editingEntry changes
  useState(() => {
    if (editingEntry) {
      setFormData({
        product: editingEntry.product || "",
        qty: editingEntry.qty || 1,
        customer: editingEntry.customer || "",
        phone: editingEntry.phone || "",
        email: editingEntry.email || "",
        state: editingEntry.state || "",
        city: editingEntry.city || "",
        address: editingEntry.address || "",
        pin: editingEntry.pin || "",
        status: editingEntry.status || "Pitching"
      })
      setOpen(true)
    }
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const entryData = {
      ...formData,
      id: editingEntry?.id || `C${1000 + Math.floor(Math.random() * 1000)}`
    }
    onAddEntry(entryData)
    setFormData({
      product: "",
      qty: 1,
      customer: "",
      phone: "",
      email: "",
      state: "",
      city: "",
      address: "",
      pin: "",
      status: "Pitching"
    })
    setOpen(false)
    onClose?.()
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: field === 'qty' ? parseInt(value) || 1 : value
    }))
  }

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen)
    if (!isOpen && onClose) {
      onClose()
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {!editingEntry && (
        <DialogTrigger asChild>
          <Button className="w-full sm:w-auto bg-brand text-primary-foreground rounded-lg px-8 py-2">
            Add New Entry
          </Button>
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-md max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg">
            {editingEntry ? 'Edit Prospect' : 'Add New Prospect'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="text-sm text-muted-foreground">
            Product ID: {editingEntry?.id || `C${1000 + Math.floor(Math.random() * 1000)}`}
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-2">
              <label className="text-sm font-medium">Product Name</label>
              <Input
                value={formData.product}
                onChange={(e) => handleChange('product', e.target.value)}
                placeholder="Select product"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Quantity</label>
              <Input
                type="number"
                value={formData.qty}
                onChange={(e) => handleChange('qty', e.target.value)}
                placeholder="1"
                min="1"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Status</label>
            <Select value={formData.status} onValueChange={(value: Row["status"]) => handleChange('status', value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pitching">Pitching</SelectItem>
                <SelectItem value="Closed">Closed</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Canceled">Canceled</SelectItem>
                <SelectItem value="Paid">Paid</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="border-t pt-4">
            <div className="font-semibold mb-3">Customer Details</div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">Customer Name</label>
                <Input
                  value={formData.customer}
                  onChange={(e) => handleChange('customer', e.target.value)}
                  placeholder="Full name"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">WhatsApp Number</label>
                <Input
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="+91"
                  required
                />
              </div>
            </div>

            <div className="space-y-2 mt-3">
              <label className="text-sm font-medium">Customer Email</label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="email@example.com"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">State</label>
                <Input
                  value={formData.state}
                  onChange={(e) => handleChange('state', e.target.value)}
                  placeholder="State"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">City</label>
                <Input
                  value={formData.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  placeholder="City"
                />
              </div>
            </div>

            <div className="space-y-2 mt-3">
              <label className="text-sm font-medium">Address</label>
              <textarea 
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                className="w-full min-h-20 p-2 border rounded-md resize-none"
                placeholder="Address"
              />
            </div>

            <div className="space-y-2 mt-3">
              <label className="text-sm font-medium">Pin Code</label>
              <Input
                value={formData.pin}
                onChange={(e) => handleChange('pin', e.target.value)}
                placeholder="Pin code"
              />
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <Button type="submit" className="rounded-full bg-success text-primary-foreground px-8">
              {editingEntry ? 'Update Entry' : 'Save Entry'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

interface PaymentDialogProps {
  entry: Row
  open: boolean
  onOpenChange: (open: boolean) => void
  onPaymentComplete: (entryId: string) => void
}

function PaymentDialog({ entry, open, onOpenChange, onPaymentComplete }: PaymentDialogProps) {
  const [copied, setCopied] = useState(false)
  const paymentLink = `https://payment.example.com/pay/${entry.id}?amount=${entry.total?.replace(/[₹ ,]/g, "")}`
  const upiId = "your-business@upi"

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(paymentLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Payment Request - ${entry.id}`,
          text: `Please pay ${entry.total} for order ${entry.id}`,
          url: paymentLink,
        })
      } catch (err) {
        console.error('Error sharing:', err)
      }
    } else {
      handleCopyLink()
    }
  }

  const handleMarkAsPaid = () => {
    onPaymentComplete(entry.id)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg text-center">Payment Request</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="bg-muted rounded-lg p-4">
            <h4 className="font-semibold mb-3">Order Summary</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Order ID:</span>
                <span className="font-medium">{entry.id}</span>
              </div>
              <div className="flex justify-between">
                <span>Customer:</span>
                <span className="font-medium">{entry.customer}</span>
              </div>
              <div className="flex justify-between">
                <span>Product:</span>
                <span className="font-medium">{entry.product}</span>
              </div>
              <div className="flex justify-between">
                <span>Quantity:</span>
                <span className="font-medium">{entry.qty}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t pt-2 mt-2">
                <span>Total Amount:</span>
                <span className="text-brand">{entry.total}</span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-4">
            <h4 className="font-semibold">Payment Methods</h4>
            
            {/* UPI QR Code */}
            <div className="text-center space-y-3">
              <div className="bg-white p-4 rounded-lg inline-block">
                <QRCodeSVG 
                  value={`upi://pay?pa=${upiId}&pn=Your Business&am=${entry.total?.replace(/[₹ ,]/g, "")}&cu=INR`}
                  size={180}
                />
              </div>
              <div className="text-sm text-muted-foreground">
                <p>Scan QR code to pay via UPI</p>
                <p className="font-mono text-xs mt-1">{upiId}</p>
              </div>
            </div>

            {/* Payment Link */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Payment Link</label>
              <div className="flex gap-2">
                <Input
                  value={paymentLink}
                  readOnly
                  className="flex-1 text-xs"
                />
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handleCopyLink}
                  className="flex-shrink-0"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handleShare}
                  className="flex-shrink-0"
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Close
            </Button>
            <Button
              onClick={handleMarkAsPaid}
              className="flex-1 bg-success text-primary-foreground"
            >
              Mark as Paid
            </Button>
          </div>

          {/* Instructions */}
          <div className="text-xs text-muted-foreground text-center">
            <p>Share the payment link with customer or ask them to scan the QR code</p>
            <p>Click "Mark as Paid" once payment is received</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}