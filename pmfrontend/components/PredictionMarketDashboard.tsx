"use client"
import { useReadContract } from "thirdweb/react";
import { Navbar } from "./Navbar";
import { predictionMarketContract } from "@/constants/contract";
import { Tabs,TabsTrigger, TabsList } from "./ui/tabs";
import { TabsContent } from "@radix-ui/react-tabs";
import { MarketCardSkeleton } from "./SkeletonCard";
import {MarketCard} from "./MarketCard";


export default function PredictionMarketDashboard() {

    const {data:marketCount,isLoading:isLoadingMarketCount} = useReadContract({

        contract:predictionMarketContract,
        method: "function marketCount() view returns (uint256)",
        params: [],

    })

    const skeletonCards =  Array.from({length:6}, (_,index) => (
        <MarketCardSkeleton key={index} />

    ))


    return (
        <div className="min-h-screen flex flex-col">
        <div className="flex-grow container mx-auto p-4">
            <Navbar />
            <div className="relative mb-4">
    <img 
        src="https://framerusercontent.com/images/qbaa71s5cLRSPXsmySlR30nD9E.png" 
        alt="Placeholder Banner" 
        className="w-full h-auto rounded-lg"
    />
    <div className="absolute inset-0 flex flex-col items-center justify-center">
        <h1 className="text-black font-extrabold text-4xl text-center bg-white  px-6 py-3 rounded-lg shadow-lg max-w-xl">
            Will this course help in dev journey / Is it worth it or not?
        </h1>
        <div className="flex gap-4 mt-4">
            <div className="bg-green-500 text-white font-bold text-xl px-6 py-2 rounded-lg shadow-md hover:bg-green-600 transition-colors">Yes</div>
            <div className="bg-red-500 text-white font-bold text-xl px-6 py-2 rounded-lg shadow-md hover:bg-red-600 transition-colors">No</div>
        </div>
    </div>
</div>
            <Tabs defaultValue="active" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="active">Active</TabsTrigger>
                    <TabsTrigger value="pending">Pending Resolution</TabsTrigger>
                    <TabsTrigger value="resolved">Resolved</TabsTrigger>
                </TabsList>
                
                {isLoadingMarketCount ? (
                    <TabsContent value="active" className="mt-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                            {skeletonCards}
                        </div>
                    </TabsContent>
                ) : (
                    <>
                        <TabsContent value="active">
                            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                {Array.from({ length: Number(marketCount) }, (_, index) => (
                                    <MarketCard 
                                        key={index} 
                                        index={index} 
                                        filter="active"
                                    />
                                ))}
                            </div>
                        </TabsContent>
                        
                        <TabsContent value="pending">
                            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                {Array.from({ length: Number(marketCount) }, (_, index) => (
                                    <MarketCard 
                                        key={index} 
                                        index={index}
                                        filter="pending"
                                    />
                                ))}
                            </div>
                        </TabsContent>
                        
                        <TabsContent value="resolved">
                            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                {Array.from({ length: Number(marketCount) }, (_, index) => (
                                    <MarketCard 
                                        key={index} 
                                        index={index}
                                        filter="resolved"
                                    />
                                ))}
                            </div>
                        </TabsContent>
                    </>
                )}
            </Tabs>
        </div>
       
    </div>
    )
     
}