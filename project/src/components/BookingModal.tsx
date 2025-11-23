import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { format } from "date-fns";
import { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Language, translations } from '../translations';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export function BookingModal({ isOpen, onClose, language }: BookingModalProps) {
  const t = translations[language].booking;
  const today = new Date();
  const [date, setDate] = useState<Date>(today);
  const [time, setTime] = useState<string | null>(null);

  const timeSlots = [
    { time: "09:00", available: true },
    { time: "09:30", available: false },
    { time: "10:00", available: true },
    { time: "10:30", available: true },
    { time: "11:00", available: true },
    { time: "11:30", available: false },
    { time: "12:00", available: false },
    { time: "12:30", available: true },
    { time: "13:00", available: true },
    { time: "13:30", available: true },
    { time: "14:00", available: true },
    { time: "14:30", available: false },
    { time: "15:00", available: true },
    { time: "15:30", available: true },
    { time: "16:00", available: true },
    { time: "16:30", available: true },
    { time: "17:00", available: true },
    { time: "17:30", available: false },
  ];

  const handleConfirm = () => {
    if (date && time) {
      console.log("Booking confirmed for:", format(date, "EEEE, MMMM d, yyyy"), "at", time);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-all duration-200"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="p-6 border-b border-slate-700/50">
                  <h2 className="text-2xl font-bold text-slate-100">{t.title}</h2>
                  <p className="text-slate-400 mt-1">{t.subtitle}</p>
                </div>

                <div className="p-6">
                  <div className="rounded-lg border border-slate-700 bg-slate-800/50">
                    <div className="flex max-sm:flex-col">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(newDate) => {
                          if (newDate) {
                            setDate(newDate);
                            setTime(null);
                          }
                        }}
                        className="p-4 sm:pe-5"
                        disabled={[
                          { before: today },
                        ]}
                      />
                      <div className="relative w-full max-sm:h-48 sm:w-40">
                        <div className="absolute inset-0 border-slate-700 py-4 max-sm:border-t">
                          <ScrollArea className="h-full border-slate-700 sm:border-s">
                            <div className="space-y-3">
                              <div className="flex h-5 shrink-0 items-center px-5">
                                <p className="text-sm font-medium text-slate-100">{format(date, "EEEE, d")}</p>
                              </div>
                              <div className="grid gap-1.5 px-5 max-sm:grid-cols-2">
                                {timeSlots.map(({ time: timeSlot, available }) => (
                                  <Button
                                    key={timeSlot}
                                    variant={time === timeSlot ? "default" : "outline"}
                                    size="sm"
                                    className="w-full"
                                    onClick={() => setTime(timeSlot)}
                                    disabled={!available}
                                  >
                                    {timeSlot}
                                  </Button>
                                ))}
                              </div>
                            </div>
                          </ScrollArea>
                        </div>
                      </div>
                    </div>
                  </div>

                  {date && time && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/30"
                    >
                      <p className="text-sm text-slate-300">
                        {t.selectedLabel} <span className="font-semibold text-cyan-400">{format(date, "EEEE, MMMM d, yyyy")}</span> {t.atTime} <span className="font-semibold text-cyan-400">{time}</span>
                      </p>
                    </motion.div>
                  )}
                </div>

                <div className="p-6 border-t border-slate-700/50 flex gap-3 justify-end">
                  <Button
                    variant="outline"
                    onClick={onClose}
                    className="border-slate-600 text-slate-300 hover:bg-slate-800"
                  >
                    {t.cancel}
                  </Button>
                  <Button
                    onClick={handleConfirm}
                    disabled={!date || !time}
                    className="bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-500 hover:to-blue-700 text-white"
                  >
                    {t.confirm}
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
