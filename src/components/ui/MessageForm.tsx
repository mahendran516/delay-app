import { Textarea } from "./textarea";
import { Input } from "./input";
import { Button } from "./button";
import { useState } from "react";

const MessageForm = () => {
  const [message, setMessage] = useState<string>("");
  const [delay, setDelay] = useState<number>(10);
  const [isSending, setIsSending] = useState<boolean>(false);
  const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);
  const [sentMessage, setSentMessage] = useState<string>("");

  const handleSend = () => {
    setIsSending(true);
    const id = setTimeout(() => {
      setSentMessage(message);
      setMessage("");
      setIsSending(false);
    },delay*1000);

    setTimerId(id);
  };

  const handleCancel = () => {
    if (timerId) clearTimeout(timerId);
    setIsSending(false);
  };
  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded-lg shadow-sm bg-blue-400 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Dm delay button</h2>
      <Textarea
        placeholder="Type your message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <Input
      value={delay}
        placeholder="Delay in seconds"
        type="number"
       
        onChange={(e) => setDelay(Number(e.target.value))}
        disabled={isSending}
      />
      {!isSending ? (
        <Button className="w-full" onClick={handleSend}>
          send with delay
        </Button>
      ) : (
        <Button className="w-full" variant="destructive" onClick={handleCancel}>
          Cancel sending
        </Button>
      )}
      {sentMessage && (
        <div className="bg-green-100 border rounded text-green-900">
          <p className="font-semibold">message sent:</p>
          <p>{sentMessage}</p>
        </div>
      )}
    </div>
  );
};

export default MessageForm;
