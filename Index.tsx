import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ConvertTab } from "@/components/ConvertTab";
import { RatesTab } from "@/components/RatesTab";
import { ProfitTab } from "@/components/ProfitTab";
import { Calculator, TrendingUp, DollarSign } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-4 sm:py-8 px-3 sm:px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
            Currency Profit Calculator
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Convert currencies, manage rates, and analyze profits
          </p>
        </div>

        {/* Main Content */}
        <Card className="shadow-xl border-2">
          <Tabs defaultValue="convert" className="w-full">
            <TabsList className="grid w-full grid-cols-3 h-auto p-1 sm:p-2 gap-1">
              <TabsTrigger value="convert" className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-base">
                <Calculator className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">Convert Currency</span>
                <span className="sm:hidden">Convert</span>
              </TabsTrigger>
              <TabsTrigger value="rates" className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-base">
                <DollarSign className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">Exchange Rates</span>
                <span className="sm:hidden">Rates</span>
              </TabsTrigger>
              <TabsTrigger value="profit" className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-base">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Profit</span>
              </TabsTrigger>
            </TabsList>

            <div className="p-3 sm:p-6">
              <TabsContent value="convert" className="mt-0">
                <ConvertTab />
              </TabsContent>

              <TabsContent value="rates" className="mt-0">
                <RatesTab />
              </TabsContent>

              <TabsContent value="profit" className="mt-0">
                <ProfitTab />
              </TabsContent>
            </div>
          </Tabs>
        </Card>
      </div>
    </div>
  );
};

export default Index;
