import { useBetslip } from "@/hooks/use-betslip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Betslip() {
  const {
    selections,
    stake,
    totalOdds,
    potentialWin,
    isOpen,
    removeSelection,
    clearSelections,
    setStake,
    setIsOpen,
  } = useBetslip();

  const { toast } = useToast();
  const [isPlacingBet, setIsPlacingBet] = useState(false);

  const handleStakeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    setStake(value);
  };

  const handlePlaceBet = async () => {
    if (selections.length === 0) {
      toast({
        title: "Error",
        description: "Please add selections to your betslip",
        variant: "destructive",
      });
      return;
    }

    if (stake <= 0) {
      toast({
        title: "Error",
        description: "Please enter a valid stake amount",
        variant: "destructive",
      });
      return;
    }

    setIsPlacingBet(true);

    try {
      // In a real app, this would make an API call to place the bet
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call

      toast({
        title: "Bet Placed Successfully!",
        description: `Your bet of ₦${stake.toFixed(2)} has been placed.`,
      });

      clearSelections();
      setIsOpen(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to place bet. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsPlacingBet(false);
    }
  };

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 bg-white shadow-2xl border-t transform transition-transform duration-300 z-40 ${
        isOpen ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="max-w-md mx-auto">
        {/* Betslip Header */}
        <div className="flex items-center justify-between p-4 border-b bg-msport-green text-white">
          <h3 className="font-semibold flex items-center">
            <i className="fas fa-ticket-alt mr-2"></i>
            Betslip ({selections.length})
          </h3>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:text-gray-200"
          >
            <X size={20} />
          </button>
        </div>

        {/* Betslip Content */}
        <div className="p-4 max-h-96 overflow-y-auto">
          {selections.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              <i className="fas fa-ticket-alt text-4xl mb-2"></i>
              <p>Click on odds to add to your betslip</p>
            </div>
          ) : (
            <>
              <div className="space-y-3 mb-4">
                {selections.map((selection) => (
                  <div key={selection.id} className="border rounded-lg p-3">
                    <div className="flex justify-between items-start mb-2">
                      <div className="text-sm font-medium">
                        {selection.homeTeam} vs {selection.awayTeam}
                      </div>
                      <button
                        onClick={() => removeSelection(selection.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <div className="text-xs text-gray-500 mb-2">
                      {selection.league} • {selection.selection}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Odds:</span>
                      <span className="font-bold text-msport-green">
                        {selection.odds}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bet Amount and Total */}
              <div className="space-y-3 border-t pt-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Stake Amount (NGN)
                  </label>
                  <Input
                    type="number"
                    value={stake || ""}
                    onChange={handleStakeChange}
                    placeholder="Enter stake"
                    min="1"
                    className="w-full"
                  />
                </div>
                <div className="flex justify-between text-sm">
                  <span>Total Odds:</span>
                  <span className="font-bold">{totalOdds.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Potential Win:</span>
                  <span className="text-msport-green">
                    ₦{potentialWin.toFixed(2)}
                  </span>
                </div>
                <Button
                  onClick={handlePlaceBet}
                  disabled={isPlacingBet || selections.length === 0 || stake <= 0}
                  className="w-full bg-msport-green text-white py-3 rounded-lg font-semibold hover:bg-msport-dark-green transition-colors disabled:opacity-50"
                >
                  {isPlacingBet ? "Placing Bet..." : "Place Bet"}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
