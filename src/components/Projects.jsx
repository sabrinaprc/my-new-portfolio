import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from './ui/button';

export default function Projects() {
  const projects = [
    {
      title: "Weatherfy (Currently in development)",
      description: "Unfortunately, Spotify API discontinued certain features that were vital for this application to work:( but here is the purpose: A full-stack web app that recommends Spotify playlists based on real-time weather data. Built with React, FastAPI, and PostgreSQL, Weatherfy uses the Spotify and OpenWeatherMap APIs to generate mood-based playlists. Deployed using AWS EC2 and Docker (public access coming soon).",
      image: "./images/weatherfy.png",
      tech: ["React", "FastAPI", "PostgreSQL", "Spotify API", "OpenWeather API", "AWS and Docker coming soon"],
      category: "Web Application",
      link: "https://github.com/sabrinaprc/Weatherfy"
    },
    {
      title: "Freshventory",
      description: "A smart fridge inventory app that uses AI-powered image recognition to detect ingredients from a fridge photo and suggest recipes. Built with React Native, Firebase, and Roboflow, it helps users reduce food waste and simplify meal planning—perfect for busy students and households.",
      image: "./images/Freshventory.jpg",
      tech: ["React Native", "Firebase", "Roboflow", "Spoonacular API"],
      category: "AI + Full Stack",
      link: "https://devpost.com/software/freshventory"
    },
    {
      title: "Search Engine",
      description: "A custom-built search engine using TF-IDF for ranking and MongoDB for document storage. Built without external libraries like Lucene to demonstrate core IR concepts.",
      image: "./images/search-engine.png",
      tech: ["Python", "MongoDB", "TF-IDF", "Flask"],
      category: "Information Retrieval",
      link: "https://github.com/sabrinaprc/Search-Engine-Updated"
    },
    {
      title: "ChompBot",
      description: "An AI-powered restaurant assistant that helps users find food spots using natural language. Built with ChatterBot and Yelp API, it interprets your preferences—like cuisine, location, and vibe—and responds with curated options and menus. Designed as a friendly, chat-based tool to cut through the noise of endless low-rated listings.",
      image: "./images/chompbot.jpg",
      tech: ["Python", "Yelp API", "ChatterBot", "Tkinter"],
      category: "Conversational AI",
      link: "https://devpost.com/software/chompbot"
    },
  ];

  const dataScienceProjects = [
    {
      title: "IMDb Sentiment Classifier",
      description: "A machine learning project that classifies IMDb movie reviews as positive or negative using logistic regression, k-NN, and a feedforward neural network. Compared classifier performance using accuracy, F1-score, and ROC curves.",
      image: "./images/imdb.png",
      tech: ["Python", "Scikit-learn", "PyTorch", "Matplotlib"],
      category: "Data Science",
      link: "https://github.com/sabrinaprc/IMDB-Analysis-178-Project",
      report: "https://docs.google.com/document/d/118_3pZLQmgtcgkDfPkbb6UXK5USpbEJjaZ032zW_Woc/edit?usp=sharing"
    },
    {
      title: "Student Performance Analysis",
      description: "Analyzed student academic and behavioral data to uncover patterns affecting final exam performance. Applied logistic regression and correlation analysis to identify predictors like attendance, study time, and parental education.",
      image: "./images/studentperformance.png",
      tech: ["Python", "Pandas", "Seaborn", "Scikit-learn"],
      category: "Data Science",
      link: "https://github.com/sabrinaprc/School-Analysis"
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold font-inter text-black mb-6">
            Projects
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            This section is under construction and will be updated soon.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="h-full border-none shadow-2xl bg-blue-200 backdrop-blur-sm overflow-hidden">
              <CardContent className="p-10 text-center">
                <h3 className="text-4xl font-semibold text-blue-900 mb-6">Under Construction</h3>
                <p className="text-lg text-blue-800 leading-relaxed">
                  The projects section is currently being updated. Please check back soon for new work.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
