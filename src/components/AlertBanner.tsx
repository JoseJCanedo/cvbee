"use client";

import { Alert } from "@heroui/react";

interface AlertBannerProps {
  status: "accent" | "warning" | "danger";
  title: string;
  body?: string;
  link?: string;
}

export default function AlertBanner({ status, title, body, link }: AlertBannerProps) {
  return (
    <Alert status={status} className="border border-border">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>{title}</Alert.Title>
        {body && <Alert.Description>{body}</Alert.Description>}
        {link && (
          <a href={link} className="text-sm font-semibold underline">
            More information
          </a>
        )}
      </Alert.Content>
    </Alert>
  );
}
