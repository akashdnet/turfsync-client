import Link from "next/link";
import { ArrowRight, XCircle } from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export default function PaymentCancelPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <Card className="mx-auto w-full max-w-lg">
          <CardContent className="flex flex-col items-center px-6 py-10 text-center sm:px-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-600">
              <XCircle className="h-8 w-8" aria-hidden="true" />
            </div>

            <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
              Payment Cancelled
            </h1>

            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-slate-600">
              Your checkout was cancelled and no charge was made to your card.
              You can return to browse open turfs or review your pending bookings
              anytime.
            </p>

            <div className="mt-7 flex w-full flex-col gap-2.5 sm:flex-row">
              <Link href="/turfs" className="flex-1">
                <Button
                  size="lg"
                  className="w-full"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Browse Turfs
                </Button>
              </Link>
              <Link href="/player/dashboard" className="flex-1">
                <Button variant="outline" size="lg" className="w-full">
                  My Bookings
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}
