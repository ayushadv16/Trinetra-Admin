export interface AIRecommendation {
  id: string
  type: "routing" | "scheduling" | "capacity" | "maintenance" | "emergency"
  priority: "low" | "medium" | "high" | "critical"
  title: string
  description: string
  confidence: number
  impact: string
  algorithm: string
  parameters: Record<string, any>
  timestamp: Date
  status: "pending" | "approved" | "rejected" | "executed" | "scheduled"
  scheduledFor?: Date
  estimatedDuration?: number
  affectedTrains: string[]
  affectedSections: string[]
  reasoning: string[]
  alternatives: Array<{
    description: string
    confidence: number
    impact: string
  }>
}

export interface AIMetrics {
  totalRecommendations: number
  successRate: number
  averageConfidence: number
  executionTime: number
  costSavings: number
  delayReduction: number
}

export interface NetworkState {
  trains: Array<{
    id: string
    route: string
    status: "on-time" | "delayed" | "cancelled"
    delay: number
    passengers: number
    location: string
    nextStation: string
    eta: Date
  }>
  sections: Array<{
    id: string
    name: string
    capacity: number
    utilization: number
    status: "normal" | "congested" | "blocked" | "maintenance"
    trains: string[]
    signals: Array<{
      id: string
      status: "green" | "yellow" | "red"
      type: "entry" | "exit" | "junction"
    }>
  }>
  weather: {
    condition: string
    visibility: number
    temperature: number
    windSpeed: number
    impact: "none" | "minor" | "moderate" | "severe"
  }
  incidents: Array<{
    id: string
    type: string
    severity: "low" | "medium" | "high"
    location: string
    description: string
    estimatedResolution: Date
  }>
}

class AIEngineService {
  private recommendations: AIRecommendation[] = []
  private networkState: NetworkState | null = null
  private metrics: AIMetrics = {
    totalRecommendations: 0,
    successRate: 0.94,
    averageConfidence: 0.87,
    executionTime: 0,
    costSavings: 0,
    delayReduction: 0,
  }
  private subscribers: Array<(recommendations: AIRecommendation[]) => void> = []
  private metricsSubscribers: Array<(metrics: AIMetrics) => void> = []
  private networkSubscribers: Array<(state: NetworkState) => void> = []

  constructor() {
    this.initializeNetworkState()
    this.startAIEngine()
  }

  private initializeNetworkState() {
    this.networkState = {
      trains: [
        {
          id: "NK-2847",
          route: "North-Central",
          status: "delayed",
          delay: 3,
          passengers: 420,
          location: "Approaching Central Junction",
          nextStation: "Central Station",
          eta: new Date(Date.now() + 8 * 60000),
        },
        {
          id: "SK-1234",
          route: "South-Central",
          status: "on-time",
          delay: 0,
          passengers: 380,
          location: "Platform 3",
          nextStation: "South Terminal",
          eta: new Date(Date.now() + 12 * 60000),
        },
        {
          id: "CJ-9876",
          route: "Central-Junction",
          status: "on-time",
          delay: 0,
          passengers: 290,
          location: "En route",
          nextStation: "Junction Station",
          eta: new Date(Date.now() + 15 * 60000),
        },
      ],
      sections: [
        {
          id: "north-corridor",
          name: "North Corridor",
          capacity: 100,
          utilization: 85,
          status: "congested",
          trains: ["NK-2847"],
          signals: [
            { id: "N1", status: "yellow", type: "entry" },
            { id: "N2", status: "green", type: "junction" },
            { id: "N3", status: "red", type: "exit" },
          ],
        },
        {
          id: "south-corridor",
          name: "South Corridor",
          capacity: 100,
          utilization: 65,
          status: "normal",
          trains: ["SK-1234"],
          signals: [
            { id: "S1", status: "green", type: "entry" },
            { id: "S2", status: "green", type: "junction" },
            { id: "S3", status: "green", type: "exit" },
          ],
        },
        {
          id: "central-junction",
          name: "Central Junction",
          capacity: 150,
          utilization: 75,
          status: "normal",
          trains: ["CJ-9876"],
          signals: [
            { id: "C1", status: "green", type: "entry" },
            { id: "C2", status: "yellow", type: "junction" },
            { id: "C3", status: "green", type: "exit" },
          ],
        },
      ],
      weather: {
        condition: "Clear",
        visibility: 10,
        temperature: 22,
        windSpeed: 5,
        impact: "none",
      },
      incidents: [],
    }
  }

  private startAIEngine() {
    // Generate initial recommendations
    this.generateRecommendations()

    // Update network state every 5 seconds
    setInterval(() => {
      this.updateNetworkState()
    }, 5000)

    // Generate new recommendations every 30 seconds
    setInterval(() => {
      this.generateRecommendations()
    }, 30000)

    // Update metrics every 10 seconds
    setInterval(() => {
      this.updateMetrics()
    }, 10000)
  }

  private updateNetworkState() {
    if (!this.networkState) return

    // Simulate train movements and status changes
    this.networkState.trains.forEach((train) => {
      // Random delay fluctuations
      if (Math.random() < 0.1) {
        train.delay = Math.max(0, train.delay + (Math.random() - 0.5) * 2)
        train.status = train.delay > 2 ? "delayed" : "on-time"
      }

      // Update passenger counts
      train.passengers += Math.floor((Math.random() - 0.5) * 20)
      train.passengers = Math.max(50, Math.min(500, train.passengers))

      // Update ETA
      train.eta = new Date(train.eta.getTime() + train.delay * 60000)
    })

    // Update section utilization
    this.networkState.sections.forEach((section) => {
      section.utilization += (Math.random() - 0.5) * 10
      section.utilization = Math.max(30, Math.min(100, section.utilization))

      if (section.utilization > 90) {
        section.status = "congested"
      } else if (section.utilization > 70) {
        section.status = "normal"
      } else {
        section.status = "normal"
      }

      // Update signals based on utilization
      section.signals.forEach((signal) => {
        if (section.utilization > 85 && Math.random() < 0.3) {
          signal.status = "yellow"
        } else if (section.utilization > 95 && Math.random() < 0.2) {
          signal.status = "red"
        } else {
          signal.status = "green"
        }
      })
    })

    this.notifyNetworkSubscribers()
  }

  private generateRecommendations() {
    if (!this.networkState) return

    const algorithms = [
      "Rolling Horizon CP-SAT",
      "Greedy Lookahead",
      "Criticality Scoring",
      "Maximum Delay Impact",
      "Reinforcement Learning",
      "Genetic Algorithm",
      "Simulated Annealing",
      "Neural Network Optimizer",
    ]

    const newRecommendations: AIRecommendation[] = []

    // Analyze current network state and generate recommendations
    this.networkState.sections.forEach((section) => {
      if (section.utilization > 85) {
        newRecommendations.push({
          id: `ai_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          type: "capacity",
          priority: section.utilization > 95 ? "critical" : "high",
          title: `Congestion Management - ${section.name}`,
          description: `Implement dynamic routing to reduce congestion in ${section.name} (${section.utilization}% utilization)`,
          confidence: 0.85 + Math.random() * 0.1,
          impact: `Reduce congestion by 15-20%, improve throughput by ${Math.floor(Math.random() * 10 + 10)}%`,
          algorithm: algorithms[Math.floor(Math.random() * algorithms.length)],
          parameters: {
            currentUtilization: section.utilization,
            targetUtilization: 75,
            affectedTrains: section.trains.length,
            estimatedTime: Math.floor(Math.random() * 10 + 5),
          },
          timestamp: new Date(),
          status: "pending",
          affectedTrains: section.trains,
          affectedSections: [section.id],
          reasoning: [
            `Current utilization (${section.utilization}%) exceeds optimal threshold (80%)`,
            `${section.trains.length} trains currently in section`,
            "Alternative routing available via adjacent corridors",
            "Weather conditions favorable for rerouting",
          ],
          alternatives: [
            {
              description: "Temporary speed restrictions",
              confidence: 0.75,
              impact: "Reduce congestion by 10%, minimal throughput impact",
            },
            {
              description: "Hold trains at previous stations",
              confidence: 0.65,
              impact: "Prevent further congestion, may increase passenger wait times",
            },
          ],
        })
      }
    })

    // Check for delayed trains
    this.networkState.trains.forEach((train) => {
      if (train.delay > 3) {
        newRecommendations.push({
          id: `ai_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          type: "scheduling",
          priority: train.delay > 8 ? "critical" : "high",
          title: `Delay Recovery - ${train.id}`,
          description: `Implement recovery strategy for ${train.id} (${train.delay} min delay)`,
          confidence: 0.88 + Math.random() * 0.08,
          impact: `Reduce delay by ${Math.floor(train.delay * 0.6)} minutes, maintain schedule integrity`,
          algorithm: algorithms[Math.floor(Math.random() * algorithms.length)],
          parameters: {
            currentDelay: train.delay,
            targetDelay: Math.max(0, train.delay - 3),
            passengers: train.passengers,
            route: train.route,
          },
          timestamp: new Date(),
          status: "pending",
          affectedTrains: [train.id],
          affectedSections: [],
          reasoning: [
            `Train ${train.id} delayed by ${train.delay} minutes`,
            `${train.passengers} passengers affected`,
            "Express routing available",
            "Connection dependencies identified",
          ],
          alternatives: [
            {
              description: "Skip non-essential stops",
              confidence: 0.82,
              impact: "Reduce delay by 4-5 minutes",
            },
            {
              description: "Increase speed on clear sections",
              confidence: 0.78,
              impact: "Reduce delay by 2-3 minutes",
            },
          ],
        })
      }
    })

    // Predictive maintenance recommendations
    if (Math.random() < 0.3) {
      newRecommendations.push({
        id: `ai_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        type: "maintenance",
        priority: "medium",
        title: "Predictive Maintenance Alert",
        description: "Schedule preventive maintenance for Track Section B-7 based on usage patterns",
        confidence: 0.76 + Math.random() * 0.1,
        impact: "Prevent potential service disruption, extend infrastructure lifespan by 15%",
        algorithm: "Predictive Analytics ML",
        parameters: {
          sectionId: "B-7",
          usageHours: 2847,
          lastMaintenance: "2024-01-01",
          riskScore: 0.73,
        },
        timestamp: new Date(),
        status: "pending",
        scheduledFor: new Date(Date.now() + 24 * 60 * 60 * 1000),
        estimatedDuration: 4,
        affectedTrains: [],
        affectedSections: ["B-7"],
        reasoning: [
          "Usage patterns indicate increased wear",
          "Vibration sensors show anomalies",
          "Optimal maintenance window identified",
          "Minimal service impact during scheduled time",
        ],
        alternatives: [
          {
            description: "Emergency maintenance if failure occurs",
            confidence: 0.45,
            impact: "8-12 hour service disruption, 300% higher cost",
          },
        ],
      })
    }

    // Add new recommendations to the list
    this.recommendations = [...newRecommendations, ...this.recommendations.slice(0, 20)]
    this.metrics.totalRecommendations += newRecommendations.length

    this.notifySubscribers()
  }

  private updateMetrics() {
    const executedRecommendations = this.recommendations.filter((r) => r.status === "executed")
    const totalRecommendations = this.recommendations.length

    this.metrics = {
      ...this.metrics,
      successRate: totalRecommendations > 0 ? executedRecommendations.length / totalRecommendations : 0.94,
      averageConfidence:
        totalRecommendations > 0
          ? this.recommendations.reduce((sum, r) => sum + r.confidence, 0) / totalRecommendations
          : 0.87,
      executionTime: Math.random() * 2 + 1,
      costSavings: Math.floor(Math.random() * 50000 + 100000),
      delayReduction: Math.floor(Math.random() * 30 + 45),
    }

    this.notifyMetricsSubscribers()
  }

  // Public methods
  subscribe(callback: (recommendations: AIRecommendation[]) => void) {
    this.subscribers.push(callback)
    callback(this.recommendations)
    return () => {
      this.subscribers = this.subscribers.filter((sub) => sub !== callback)
    }
  }

  subscribeToMetrics(callback: (metrics: AIMetrics) => void) {
    this.metricsSubscribers.push(callback)
    callback(this.metrics)
    return () => {
      this.metricsSubscribers = this.metricsSubscribers.filter((sub) => sub !== callback)
    }
  }

  subscribeToNetwork(callback: (state: NetworkState) => void) {
    this.networkSubscribers.push(callback)
    if (this.networkState) callback(this.networkState)
    return () => {
      this.networkSubscribers = this.networkSubscribers.filter((sub) => sub !== callback)
    }
  }

  approveRecommendation(id: string) {
    const recommendation = this.recommendations.find((r) => r.id === id)
    if (recommendation) {
      recommendation.status = "approved"
      // Simulate execution after 2 seconds
      setTimeout(() => {
        recommendation.status = "executed"
        this.notifySubscribers()
      }, 2000)
      this.notifySubscribers()
    }
  }

  rejectRecommendation(id: string, reason?: string) {
    const recommendation = this.recommendations.find((r) => r.id === id)
    if (recommendation) {
      recommendation.status = "rejected"
      this.notifySubscribers()
    }
  }

  scheduleRecommendation(id: string, scheduledFor: Date) {
    const recommendation = this.recommendations.find((r) => r.id === id)
    if (recommendation) {
      recommendation.status = "scheduled"
      recommendation.scheduledFor = scheduledFor
      this.notifySubscribers()
    }
  }

  getNetworkState() {
    return this.networkState
  }

  getMetrics() {
    return this.metrics
  }

  private notifySubscribers() {
    this.subscribers.forEach((callback) => callback(this.recommendations))
  }

  private notifyMetricsSubscribers() {
    this.metricsSubscribers.forEach((callback) => callback(this.metrics))
  }

  private notifyNetworkSubscribers() {
    if (this.networkState) {
      this.networkSubscribers.forEach((callback) => callback(this.networkState!))
    }
  }
}

export const aiEngine = new AIEngineService()
