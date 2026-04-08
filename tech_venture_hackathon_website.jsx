import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Trophy, Calendar, Mail } from "lucide-react";

export default function TechVentureSite(){
  return (
    <div className="bg-slate-950 text-white min-h-screen">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold">Tech Venture</h1>
        <div className="space-x-6 text-sm">
          <a href="#about">About</a>
          <a href="#events">Events</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-28 px-6">
        <motion.h1
          initial={{opacity:0,y:20}}
          animate={{opacity:1,y:0}}
          className="text-5xl font-bold mb-6">
          HackXtreme 2026
        </motion.h1>

        <p className="text-slate-300 max-w-xl mx-auto mb-8">
        Join the ultimate hackathon experience by Tech Venture. Build innovative projects, connect with developers and win exciting prizes.
        </p>

        <Button className="rounded-2xl px-8 py-6 text-lg">Register Now</Button>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">About Tech Venture</h2>

        <p className="text-slate-400 leading-relaxed">
        Tech Venture is a growing tech community focused on innovation, learning and collaboration. We organize hackathons, workshops and networking events where developers, designers and tech enthusiasts build real-world projects.
        </p>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto px-6 pb-20">

        <Card className="bg-slate-900 border-slate-800">
          <CardContent className="p-6">
            <Trophy/>
            <h3 className="text-xl font-semibold mt-4">Hackathons</h3>
            <p className="text-slate-400 mt-2">Participate in exciting coding competitions and build innovative solutions.</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800">
          <CardContent className="p-6">
            <Users/>
            <h3 className="text-xl font-semibold mt-4">Community</h3>
            <p className="text-slate-400 mt-2">Connect with developers and collaborate on impactful tech projects.</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800">
          <CardContent className="p-6">
            <Calendar/>
            <h3 className="text-xl font-semibold mt-4">Events</h3>
            <p className="text-slate-400 mt-2">Regular workshops, hackathons and networking sessions.</p>
          </CardContent>
        </Card>

      </section>

      {/* Event Section */}
      <section id="events" className="py-20 px-6 bg-slate-900">
        <div className="max-w-5xl mx-auto">

        <h2 className="text-3xl font-semibold mb-6">HackXtreme 2026</h2>

        <p className="text-slate-400 mb-6">
        Hosted at GeeksforGeeks Noida in collaboration with Singularity. Sponsored by RunAnywhere (YC W26).
        </p>

        <Button className="rounded-2xl">View Details</Button>

        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-10">Team</h2>

        <div className="grid md:grid-cols-3 gap-6">

          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-6">
              <h3 className="font-semibold">Founder</h3>
              <p className="text-slate-400">Tech Venture</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-6">
              <h3 className="font-semibold">Tech Head</h3>
              <p className="text-slate-400">Team Member</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-6">
              <h3 className="font-semibold">Community Manager</h3>
              <p className="text-slate-400">Team Member</p>
            </CardContent>
          </Card>

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 bg-slate-900">
        <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">Contact</h2>

        <p className="text-slate-400 mb-6">
        Want to collaborate, sponsor or participate? Contact us.
        </p>

        <Button className="rounded-2xl">
        <Mail className="mr-2"/> Email Us
        </Button>

        </div>
      </section>

      {/* Footer */}
      <footer className="text-center p-8 border-t border-slate-800 text-slate-400">
        © 2026 Tech Venture. All rights reserved.
      </footer>

    </div>
  )
}
