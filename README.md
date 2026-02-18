# X Bot Detector

A web application that analyzes X (Twitter) handles to detect bot engagement, trace suspicious activity, and identify fake followers.

## Framework

Static HTML with Vanilla JavaScript

## Preview

Configured to run on `0.0.0.0:8080` for k8s HTTPRoute access. The system handles installation and startup.

## Theme

Clean Light theme with soft shadows, neutral gray backgrounds, and blue accent colors for a professional, modern SaaS aesthetic.

## Features

- **Bot Score Analysis**: Calculate an overall bot engagement score for any X handle
- **Suspicious Pattern Detection**: Identify common bot behaviors and manipulation tactics
- **Engagement Breakdown**: Visualize genuine vs suspicious vs bot-like engagement
- **Recent Posts Analysis**: Analyze individual posts for bot engagement
- **Bot Account Detection**: List detected bot accounts engaging with the handle
- **Real-time Results**: Instant analysis with visual feedback

## Note

This is a demonstration tool with simulated data for educational purposes. In a production environment, this would integrate with the X (Twitter) API to fetch real account and engagement data.