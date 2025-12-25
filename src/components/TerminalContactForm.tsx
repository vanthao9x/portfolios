import { useState, useRef, useEffect } from "react";
import { CheckCircle2 } from "lucide-react";

type FormData = {
  email: string;
  name: string;
  description: string;
};

type Step = {
  id: keyof FormData;
  question: string;
  placeholder: string;
};

export default function TerminalContactForm() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    email: "",
    name: "",
    description: "",
  });
  const [input, setInput] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const steps: Step[] = [
    {
      id: "email",
      question: "To start, could you give us your email?",
      placeholder: "Enter your email...",
    },
    {
      id: "name",
      question: "Awesome! And what's your name?",
      placeholder: "Enter your name...",
    },
    {
      id: "description",
      question: "Perfect, and what you want to say?",
      placeholder: "Enter your message...",
    },
  ];

  useEffect(() => {
    inputRef.current?.focus();
  }, [currentStepIndex]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === "") return;

    setFormData((prev) => ({
      ...prev,
      [steps[currentStepIndex].id]: input,
    }));

    setInput("");

    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      setCurrentStepIndex((prev) => prev + 1);
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentStepIndex(0);
    setFormData({
      email: "",
      name: "",
      description: "",
    });
    setInput("");
    setIsCompleted(false);
  };

  const handleSendForm = () => {
    // Here you can add your form submission logic
    console.log("Form submitted:", formData);
  };

  return (
    <div className="text-white font-mono w-full px-4 sm:px-6 md:px-8">
      <div className="max-w-2xl mx-auto h-[500px] w-full">
        {/* Terminal Header */}
        <div className="bg-gray-800 rounded-t-lg p-2 sm:p-3 flex items-center">
          <div className="flex gap-1 sm:gap-2">
            <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500" />
            <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500" />
            <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500" />
          </div>
          <div className="flex-1 text-center text-xs sm:text-sm text-gray-400 truncate">
            nhat.nguyenvan25@student.passerellesnumeriques.org
          </div>
        </div>

        {/* Terminal Body */}
        <div className="bg-gray-900/50 backdrop-blur-sm p-3 sm:p-6 rounded-b-lg h-[calc(100%-48px)] flex flex-col">
          <div className="pb-4">
            <h1 className="text-lg sm:text-xl">Hey there! I am excited to connect 🤝</h1>
            <div className="mt-4 sm:mt-6 border-t-2 border-dashed border-white/100" />
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 sm:space-y-4">
            {steps.map((step, index) => {
              if (index > currentStepIndex) return null;
              const stepCompleted = index < currentStepIndex;

              return (
                <div key={step.id}>
                  <p className="text-purple-300 text-sm sm:text-base">{step.question}</p>
                  {stepCompleted && (
                    <div className="flex items-center gap-2 text-green-400 text-sm sm:text-base">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>{formData[step.id]}</span>
                    </div>
                  )}
                </div>
              );
            })}

            {!isCompleted && (
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <span className="text-green-400">❯</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={steps[currentStepIndex].placeholder}
                  className="flex-1 bg-transparent border-none outline-none placeholder-gray-500 text-sm sm:text-base w-full"
                  autoFocus
                />
              </form>
            )}

            {isCompleted && (
              <div className="space-y-3 sm:space-y-4">
                <div className="space-y-2">
                  <p className="text-white text-sm sm:text-base">Look good?</p>
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                    <button
                      onClick={handleRestart}
                      className="px-4 sm:px-6 py-2 bg-white/10 hover:bg-white/20 rounded-md transition-colors text-sm sm:text-base"
                    >
                      Restart
                    </button>
                    <button
                      onClick={handleSendForm}
                      className="px-4 sm:px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-md transition-colors text-sm sm:text-base"
                    >
                      Send it!
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}