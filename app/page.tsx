import { Header } from "@/components/header";
import { OverviewCards } from "@/components/overview-cards";
import { Insights } from "@/components/insights";
import { FinanceChart } from "@/components/charts/finance-chart";
import { ExpensePie } from "@/components/charts/expense-pie";
import { TransactionsTable } from "@/components/transactions-table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollAnimation } from "@/components/scroll-animation";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background/95 overflow-hidden pb-12 overflow-x-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-rose-500/10 blur-[120px] pointer-events-none" />
      
      <Header />
      
      <main className="relative flex-1 w-full max-w-7xl mx-auto p-4 md:p-8 space-y-10 z-10">
        <ScrollAnimation delay={0}>
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-extrabold tracking-tight">Dashboard Overview</h1>
            <p className="text-muted-foreground text-base max-w-2xl">
              Monitor your finances, track expenses, and gain insights into your spending habits with a beautiful interface.
            </p>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={0.1}>
          <OverviewCards />
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="bg-background/80 backdrop-blur border p-1 rounded-xl shadow-xs flex flex-wrap h-auto justify-start mb-2 md:mb-0">
              <TabsTrigger value="overview" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Overview</TabsTrigger>
              <TabsTrigger value="analytics" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Analytics</TabsTrigger>
              <TabsTrigger value="transactions" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Transactions</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-6 outline-none focus-visible:ring-0">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <ScrollAnimation delay={0.1} className="lg:col-span-5 space-y-4 min-w-0">
                  <FinanceChart />
                </ScrollAnimation>
                <ScrollAnimation delay={0.2} className="lg:col-span-2 space-y-4 min-w-0">
                  <Insights />
                </ScrollAnimation>
              </div>
              
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <ScrollAnimation delay={0.1} className="lg:col-span-5 min-w-0 border rounded-2xl bg-card shadow-[0_0_15px_rgba(0,0,0,0.03)] dark:shadow-[0_0_15px_rgba(0,0,0,0.2)] p-4 md:p-6 transition-all hover:shadow-[0_0_20px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_0_20px_rgba(0,0,0,0.3)]">
                  <div className="flex flex-col gap-1 mb-6 border-b border-border/50 pb-4">
                    <h3 className="text-xl font-bold">Recent Transactions</h3>
                    <p className="text-sm text-muted-foreground">Your recent financial activity.</p>
                  </div>
                  <TransactionsTable />
                </ScrollAnimation>
                <ScrollAnimation delay={0.2} className="lg:col-span-2 min-w-0">
                  <ExpensePie />
                </ScrollAnimation>
              </div>
            </TabsContent>
            
            <TabsContent value="analytics" className="space-y-6 outline-none border rounded-2xl bg-card shadow-sm p-4 md:p-6 focus-visible:ring-0">
              <h3 className="text-xl font-bold border-b border-border/50 pb-4">Detailed Analytics</h3>
              <div className="grid gap-6 md:grid-cols-2">
                <ScrollAnimation delay={0.1}>
                  <FinanceChart />
                </ScrollAnimation>
                <ScrollAnimation delay={0.2}>
                  <ExpensePie />
                </ScrollAnimation>
              </div>
            </TabsContent>
            
            <TabsContent value="transactions" className="space-y-6 outline-none border rounded-2xl bg-card shadow-sm p-4 md:p-6 focus-visible:ring-0">
              <h3 className="text-xl font-bold border-b border-border/50 pb-4">All Transactions</h3>
              <TransactionsTable />
            </TabsContent>
          </Tabs>
        </ScrollAnimation>
      </main>
    </div>
  );
}
