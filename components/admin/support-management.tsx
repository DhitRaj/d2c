"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, MessageSquare, AlertCircle, CheckCircle2, X, Send } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function SupportManagement() {
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null)
  const [messages, setMessages] = useState<{
    [key: string]: Array<{ id: string; sender: string; role: "customer" | "support"; message: string; time: string }>
  }>({
    "SUP-456": [
      {
        id: "1",
        sender: "John Doe",
        role: "customer",
        message: "Hi, I ordered a laptop 5 days ago but haven't received it yet. Can you help?",
        time: "10:30 AM",
      },
      {
        id: "2",
        sender: "Support Team",
        role: "support",
        message: "Hello John, I'm sorry to hear that. Let me check your order status right away.",
        time: "10:32 AM",
      },
      {
        id: "3",
        sender: "Support Team",
        role: "support",
        message: "I can see your order ORD-1234 is currently in transit. It should arrive within 2 business days.",
        time: "10:34 AM",
      },
      {
        id: "4",
        sender: "John Doe",
        role: "customer",
        message: "That's concerning. The estimated delivery was 3 days ago.",
        time: "10:35 AM",
      },
      {
        id: "5",
        sender: "Support Team",
        role: "support",
        message:
          "I understand your concern. Let me escalate this to our logistics team immediately. I'll get back to you within 2 hours with an update.",
        time: "10:37 AM",
      },
    ],
    "SUP-455": [
      {
        id: "1",
        sender: "Jane Smith",
        role: "customer",
        message: "I'd like to request a refund for my recent purchase. The product doesn't match the description.",
        time: "9:15 AM",
      },
      {
        id: "2",
        sender: "Support Team",
        role: "support",
        message: "Hi Jane, I'm sorry to hear that. Can you provide more details about what doesn't match?",
        time: "9:20 AM",
      },
      {
        id: "3",
        sender: "Jane Smith",
        role: "customer",
        message: "The color is completely different from what was shown in the photos.",
        time: "9:22 AM",
      },
    ],
    "SUP-454": [
      {
        id: "1",
        sender: "Bob Wilson",
        role: "customer",
        message: "The headphones I received have poor sound quality.",
        time: "Yesterday",
      },
      {
        id: "2",
        sender: "Support Team",
        role: "support",
        message: "I'm sorry to hear that Bob. Have you tried resetting them?",
        time: "Yesterday",
      },
    ],
    "SUP-453": [
      {
        id: "1",
        sender: "Alice Brown",
        role: "customer",
        message: "I received the wrong item in my order.",
        time: "2 days ago",
      },
      {
        id: "2",
        sender: "Support Team",
        role: "support",
        message: "I apologize for the mix-up. We'll send you the correct item right away.",
        time: "2 days ago",
      },
      {
        id: "3",
        sender: "Alice Brown",
        role: "customer",
        message: "Thank you! I received the correct item today.",
        time: "Yesterday",
      },
    ],
  })
  const [newMessage, setNewMessage] = useState("")

  const supportRequests = [
    {
      id: "SUP-456",
      subject: "Product not received",
      customer: "John Doe",
      seller: "Tech Store",
      orderId: "ORD-1234",
      date: "Nov 8, 2025",
      priority: "High",
      status: "Open",
    },
    {
      id: "SUP-455",
      subject: "Refund request",
      customer: "Jane Smith",
      seller: "Fashion Hub",
      orderId: "ORD-1233",
      date: "Nov 7, 2025",
      priority: "Medium",
      status: "In Progress",
    },
    {
      id: "SUP-454",
      subject: "Product quality issue",
      customer: "Bob Wilson",
      seller: "Electronics Co",
      orderId: "ORD-1232",
      date: "Nov 7, 2025",
      priority: "Low",
      status: "Open",
    },
    {
      id: "SUP-453",
      subject: "Wrong item shipped",
      customer: "Alice Brown",
      seller: "Tech Store",
      orderId: "ORD-1231",
      date: "Nov 6, 2025",
      priority: "High",
      status: "Resolved",
    },
  ]

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedRequest) return

    const newMsg = {
      id: Date.now().toString(),
      sender: "Support Team",
      role: "support" as const,
      message: newMessage,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    setMessages((prev) => ({
      ...prev,
      [selectedRequest]: [...(prev[selectedRequest] || []), newMsg],
    }))
    setNewMessage("")
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-700"
      case "Medium":
        return "bg-orange-100 text-orange-700"
      case "Low":
        return "bg-blue-100 text-blue-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open":
        return "bg-orange-100 text-orange-700"
      case "In Progress":
        return "bg-blue-100 text-blue-700"
      case "Resolved":
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const selectedRequestData = supportRequests.find((req) => req.id === selectedRequest)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Support Requests</h1>
        <p className="text-muted-foreground mt-1">Manage customer support tickets</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Open Tickets</CardTitle>
            <AlertCircle className="h-5 w-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">32</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-orange-600 font-medium">8 high priority</span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">In Progress</CardTitle>
            <MessageSquare className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">15</div>
            <p className="text-xs text-muted-foreground mt-1">Being handled</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Resolved Today</CardTitle>
            <CheckCircle2 className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">24</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-medium">+18%</span> from yesterday
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Support Tickets</CardTitle>
              <CardDescription>All customer support requests</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Search tickets..." className="pl-10 w-64" />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All Tickets</TabsTrigger>
              <TabsTrigger value="open">Open</TabsTrigger>
              <TabsTrigger value="progress">In Progress</TabsTrigger>
              <TabsTrigger value="resolved">Resolved</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ticket ID</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Seller</TableHead>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {supportRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-medium">{request.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <MessageSquare className="h-4 w-4 text-muted-foreground" />
                          {request.subject}
                        </div>
                      </TableCell>
                      <TableCell>{request.customer}</TableCell>
                      <TableCell className="text-muted-foreground">{request.seller}</TableCell>
                      <TableCell className="font-mono text-sm">{request.orderId}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{request.date}</TableCell>
                      <TableCell>
                        <Badge className={getPriorityColor(request.priority)}>{request.priority}</Badge>
                      </TableCell>
                      <TableCell>
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(request.status)}`}>
                          {request.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm" onClick={() => setSelectedRequest(request.id)}>
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {selectedRequest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-4xl h-[600px] flex flex-col">
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <CardTitle className="flex items-center gap-3">
                    <MessageSquare className="h-5 w-5" />
                    {selectedRequestData?.subject}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-4">
                    <span>Ticket: {selectedRequest}</span>
                    <span>•</span>
                    <span>Customer: {selectedRequestData?.customer}</span>
                    <span>•</span>
                    <span>Order: {selectedRequestData?.orderId}</span>
                    <span>•</span>
                    <Badge className={getPriorityColor(selectedRequestData?.priority || "")} variant="outline">
                      {selectedRequestData?.priority}
                    </Badge>
                  </CardDescription>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelectedRequest(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="flex-1 p-0 overflow-hidden">
              <ScrollArea className="h-[400px] p-6">
                <div className="space-y-4">
                  {messages[selectedRequest]?.map((msg) => (
                    <div key={msg.id} className={`flex gap-3 ${msg.role === "support" ? "flex-row-reverse" : ""}`}>
                      <Avatar className="h-8 w-8">
                        <AvatarFallback
                          className={msg.role === "support" ? "bg-primary text-primary-foreground" : "bg-muted"}
                        >
                          {msg.sender
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className={`flex flex-col gap-1 max-w-[70%] ${msg.role === "support" ? "items-end" : ""}`}>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{msg.sender}</span>
                          <span className="text-xs text-muted-foreground">{msg.time}</span>
                        </div>
                        <div
                          className={`rounded-lg px-4 py-2 ${
                            msg.role === "support" ? "bg-primary text-primary-foreground" : "bg-muted"
                          }`}
                        >
                          <p className="text-sm">{msg.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>

            <div className="border-t p-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Type your response..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      handleSendMessage()
                    }
                  }}
                />
                <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                  <Send className="h-4 w-4 mr-2" />
                  Send
                </Button>
              </div>
              <div className="flex items-center justify-between mt-3">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Mark as Resolved
                  </Button>
                  <Button variant="outline" size="sm">
                    Assign to Team
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">Press Enter to send</p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
