"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, DollarSign, TrendingUp, Clock, CheckCircle, Download } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

export function PaymentManagement() {
  const [isWithdrawalSettingsOpen, setIsWithdrawalSettingsOpen] = useState(false)

  const payments = [
    {
      id: "PAY-7891",
      seller: "Tech Store",
      orderId: "ORD-1234",
      amount: "$234.00",
      commission: "$23.40",
      netAmount: "$210.60",
      date: "Nov 8, 2025",
      status: "Completed",
    },
    {
      id: "PAY-7890",
      seller: "Fashion Hub",
      orderId: "ORD-1233",
      amount: "$567.00",
      commission: "$56.70",
      netAmount: "$510.30",
      date: "Nov 7, 2025",
      status: "Completed",
    },
    {
      id: "PAY-7889",
      seller: "Electronics Co",
      orderId: "ORD-1232",
      amount: "$123.00",
      commission: "$12.30",
      netAmount: "$110.70",
      date: "Nov 7, 2025",
      status: "Pending",
    },
  ]

  const withdrawals = [
    {
      id: "WD-345",
      seller: "Tech Store",
      amount: "$2,450.00",
      bankAccount: "****1234",
      date: "Nov 7, 2025",
      requestDate: "Nov 5, 2025",
      status: "Completed",
    },
    {
      id: "WD-344",
      seller: "Fashion Hub",
      amount: "$3,120.00",
      bankAccount: "****5678",
      date: "-",
      requestDate: "Nov 6, 2025",
      status: "Pending",
    },
    {
      id: "WD-343",
      seller: "Electronics Co",
      amount: "$1,890.00",
      bankAccount: "****9012",
      date: "Nov 6, 2025",
      requestDate: "Nov 4, 2025",
      status: "Completed",
    },
  ]

  const sellerBalances = [
    {
      seller: "Tech Store",
      totalSales: "$24,560.00",
      commission: "$2,456.00",
      available: "$5,234.00",
      pending: "$1,200.00",
      withdrawn: "$15,670.00",
    },
    {
      seller: "Fashion Hub",
      totalSales: "$34,890.00",
      commission: "$3,489.00",
      available: "$3,120.00",
      pending: "$890.00",
      withdrawn: "$27,391.00",
    },
    {
      seller: "Electronics Co",
      totalSales: "$18,920.00",
      commission: "$1,892.00",
      available: "$2,100.00",
      pending: "$450.00",
      withdrawn: "$14,478.00",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payments & Withdrawals</h1>
          <p className="text-muted-foreground mt-1">Manage seller payments and withdrawal requests</p>
        </div>
        <Dialog open={isWithdrawalSettingsOpen} onOpenChange={setIsWithdrawalSettingsOpen}>
          <DialogTrigger asChild>
            <Button>Withdrawal Settings</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Auto Withdrawal Settings</DialogTitle>
              <DialogDescription>Configure automatic withdrawal thresholds and timing</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="threshold">Minimum Withdrawal Amount</Label>
                <Input id="threshold" type="number" placeholder="100.00" />
                <p className="text-xs text-muted-foreground">
                  Sellers can only withdraw when balance exceeds this amount
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="settlement-days">Settlement Period (Days)</Label>
                <Input id="settlement-days" type="number" placeholder="7" />
                <p className="text-xs text-muted-foreground">
                  Number of days after transaction before funds are available for withdrawal
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="commission-rate">Commission Rate (%)</Label>
                <Input id="commission-rate" type="number" placeholder="10" />
                <p className="text-xs text-muted-foreground">Platform commission percentage on each sale</p>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsWithdrawalSettingsOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsWithdrawalSettingsOpen(false)}>Save Settings</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
            <DollarSign className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">$78,370</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-medium">+12.5%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Commission Earned</CardTitle>
            <TrendingUp className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">$7,837</div>
            <p className="text-xs text-muted-foreground mt-1">10% average rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Withdrawals</CardTitle>
            <Clock className="h-5 w-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">$3,120</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-orange-600 font-medium">2 requests</span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completed Today</CardTitle>
            <CheckCircle className="h-5 w-5 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">$5,670</div>
            <p className="text-xs text-muted-foreground mt-1">4 transactions</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="history">
        <TabsList>
          <TabsTrigger value="history">Payment History</TabsTrigger>
          <TabsTrigger value="withdrawals">Withdrawals</TabsTrigger>
          <TabsTrigger value="balances">Seller Balances</TabsTrigger>
        </TabsList>

        <TabsContent value="history" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Payment History</CardTitle>
                  <CardDescription>All transactions and commissions</CardDescription>
                </div>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input type="search" placeholder="Search payments..." className="pl-10 w-64" />
                  </div>
                  <Button variant="outline" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Payment ID</TableHead>
                    <TableHead>Seller</TableHead>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Net Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium">{payment.id}</TableCell>
                      <TableCell>{payment.seller}</TableCell>
                      <TableCell className="font-mono text-sm">{payment.orderId}</TableCell>
                      <TableCell className="font-medium">{payment.amount}</TableCell>
                      <TableCell className="text-red-600">{payment.commission}</TableCell>
                      <TableCell className="font-bold text-green-600">{payment.netAmount}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{payment.date}</TableCell>
                      <TableCell>
                        <Badge variant={payment.status === "Completed" ? "default" : "secondary"}>
                          {payment.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="withdrawals" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Withdrawal Requests</CardTitle>
                  <CardDescription>Manage seller withdrawal requests</CardDescription>
                </div>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input type="search" placeholder="Search withdrawals..." className="pl-10 w-64" />
                  </div>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Withdrawal ID</TableHead>
                    <TableHead>Seller</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Bank Account</TableHead>
                    <TableHead>Request Date</TableHead>
                    <TableHead>Completed Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {withdrawals.map((withdrawal) => (
                    <TableRow key={withdrawal.id}>
                      <TableCell className="font-medium">{withdrawal.id}</TableCell>
                      <TableCell>{withdrawal.seller}</TableCell>
                      <TableCell className="font-bold">{withdrawal.amount}</TableCell>
                      <TableCell className="font-mono text-sm">{withdrawal.bankAccount}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{withdrawal.requestDate}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{withdrawal.date}</TableCell>
                      <TableCell>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            withdrawal.status === "Completed"
                              ? "bg-green-100 text-green-700"
                              : withdrawal.status === "Pending"
                                ? "bg-orange-100 text-orange-700"
                                : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {withdrawal.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        {withdrawal.status === "Pending" && <Button size="sm">Approve</Button>}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="balances" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Seller Balances</CardTitle>
                  <CardDescription>Current balance status for all sellers</CardDescription>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input type="search" placeholder="Search sellers..." className="pl-10 w-64" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Seller</TableHead>
                    <TableHead>Total Sales</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Available Balance</TableHead>
                    <TableHead>Pending</TableHead>
                    <TableHead>Total Withdrawn</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sellerBalances.map((balance, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{balance.seller}</TableCell>
                      <TableCell className="font-bold">{balance.totalSales}</TableCell>
                      <TableCell className="text-red-600">{balance.commission}</TableCell>
                      <TableCell className="font-bold text-green-600">{balance.available}</TableCell>
                      <TableCell className="text-orange-600">{balance.pending}</TableCell>
                      <TableCell className="text-muted-foreground">{balance.withdrawn}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
