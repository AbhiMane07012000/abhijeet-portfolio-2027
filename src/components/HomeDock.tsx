"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Dock, DockIcon } from "@/components/ui/dock"
import { Separator } from "@/components/ui/separator"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"

const dockButtonClass = cn(
  buttonVariants({ variant: "ghost", size: "icon" }),
  "size-12 rounded-xl"
)

const NAV_ITEMS = [
  {
    label: "Files",
    href: "/files",
    image: "/dock-icons/filemanager-app.png",
  },
  {
    label: "Text Editor",
    href: "/text-editor",
    image: "/dock-icons/org.gnome.TextEditor.png",
  },
  {
    label: "Terminal",
    href: "/terminal",
    image: "/dock-icons/root-terminal-app.png",
  },
  {
    label: "Contact",
    href: "/contact",
    image: "/dock-icons/address-book-app.png",
  },
]

export function HomeDock() {
  

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3">

      <Dock
        direction="middle"
        className="mt-0 max-w-full gap-2 rounded-2xl border border-white/15 bg-background/85 p-2 shadow-xl backdrop-blur-xl"
      >

        {/* Normal Applications */}
        {NAV_ITEMS.map((item) => (
          <DockIcon key={item.label}>
            <Link
              href={item.href}
              aria-label={item.label}
              className={dockButtonClass}
            >
              <Image
                src={item.image}
                alt={item.label}
                width={30}
                height={30}
                className="size-8 object-contain"
                loading="eager"
              />
            </Link>
          </DockIcon>
        ))}


        {/* Separator before Show Apps */}
        <Separator
          orientation="vertical"
          className="mx-1 h-10"
        />

        {/* Show Apps */}
        <DockIcon>
          <Link
            href="/"
            aria-label="Show Apps"
            className={dockButtonClass}
          >
            <Image
              src="/dock-icons/Circle of Friends_orange.png"
              alt="Show Apps"
              width={28}
              height={28}
              className="size-7 object-contain"
              loading="eager"
            />
          </Link>
        </DockIcon>

      </Dock>
    </div>
  )
}
