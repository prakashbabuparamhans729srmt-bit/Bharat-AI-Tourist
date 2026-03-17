"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Bot, X, Send, Loader2, Mic } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getChatbotResponse } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: 'user' | 'bot'; text: string }[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
        // Reset chat when opening
        setMessages([{ sender: 'bot', text: "Hello! I am Bharat AI. How can I help you explore India or tell you about this app's features?" }]);
        setInputValue('');
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = { sender: 'user' as const, text: inputValue };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setLoading(true);

    try {
      const response = await getChatbotResponse({ message: userMessage.text });
      setMessages((prev) => [...prev, { sender: 'bot', text: response.response }]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [...prev, { sender: 'bot', text: "Sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-8 right-8 z-50">
        <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: 1
            }}
        >
            <Button
            onClick={toggleChat}
            className="h-16 w-16 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90"
            aria-label="Open chat"
            >
            {isOpen ? <X size={28} /> : <Bot size={28} />}
            </Button>
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-28 right-8 z-50 w-full max-w-sm"
          >
            <Card className="shadow-2xl">
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                    <Bot className="h-6 w-6 text-primary"/>
                    <CardTitle className="font-headline text-xl">Bharat AI Assistant</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="h-80 overflow-y-auto space-y-4 pr-3">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex items-end gap-2 ${
                      message.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {message.sender === 'bot' && <div className="w-6 h-6 shrink-0 rounded-full bg-primary/20 flex items-center justify-center"><Bot className="h-4 w-4 text-primary"/></div>}
                    <div
                      className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                        message.sender === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}
                    >
                      {message.text}
                    </div>
                  </div>
                ))}
                {loading && <div className="flex justify-start gap-2"><div className="w-6 h-6 shrink-0 rounded-full bg-primary/20 flex items-center justify-center"><Bot className="h-4 w-4 text-primary"/></div><div className="rounded-lg px-3 py-2 bg-muted flex items-center"><Loader2 className="h-5 w-5 animate-spin"/></div></div>}
              </CardContent>
              <CardFooter>
                <form onSubmit={handleSendMessage} className="flex w-full items-center space-x-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask about your trip..."
                    autoFocus
                    disabled={loading}
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => toast({ title: "Coming Soon!", description: "Voice input will be available in a future update." })}
                    disabled={loading}
                  >
                    <Mic className="h-4 w-4" />
                  </Button>
                  <Button type="submit" size="icon" disabled={loading}>
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
