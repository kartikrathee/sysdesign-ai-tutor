
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface WelcomeModalProps {
  onClose: () => void;
}

const WelcomeModal: React.FC<WelcomeModalProps> = ({ onClose }) => {
  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">Welcome to System Design AI Tutor</DialogTitle>
          <DialogDescription>
            Your personal assistant for mastering system design interviews
          </DialogDescription>
        </DialogHeader>
        
        <div className="py-4 space-y-4">
          <p>This AI tutor will help you learn and practice both high-level and low-level system design concepts to ace your technical interviews.</p>
          
          <div className="rounded-lg bg-secondary p-4 space-y-2">
            <h3 className="font-medium">Features include:</h3>
            <ul className="space-y-1 list-disc list-inside pl-2">
              <li>Comprehensive system design topics</li>
              <li>Sample interview questions with detailed solutions</li>
              <li>Interactive AI tutor to practice with</li>
              <li>Real-world examples and applications</li>
            </ul>
          </div>
          
          <p className="text-sm text-muted-foreground">
            Begin by exploring the topics that interest you most, or jump straight into practice with the AI tutor.
          </p>
        </div>
        
        <DialogFooter>
          <Button onClick={onClose} className="w-full">
            Get Started
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default WelcomeModal;
