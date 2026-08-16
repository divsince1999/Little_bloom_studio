"use client";

import React from "react";
import * as s from "./PageTransition.css";

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <div className={s.pageTransition}>
      {children}
    </div>
  );
}
