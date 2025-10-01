"use client"

import { RigidBody } from "@react-three/rapier"
import { Text, Html } from "@react-three/drei"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const contentData = [
  {
    position: [-8, 0.5, -8] as [number, number, number],
    title: "About Me",
    description: "Phạm Đức Long",
    color: "#4ecdc4",
    content: {
      name: "Phạm Đức Long",
      location: "Hà Nội, Vietnam",
      linkedin: "linkedin.com/in/dnclou6",
      bio: "Full-stack developer passionate about creating interactive experiences",
    },
  },
  {
    position: [8, 0.5, -8] as [number, number, number],
    title: "Projects",
    description: "My Work",
    color: "#ff6b6b",
    content: {
      projects: [
        "SOF308-xuong (Vue)",
        "SOF3022-Java-5-ASM (HTML)",
        "Article-Management (JavaScript)",
        "duan-xuong (Java)",
      ],
    },
  },
  {
    position: [-8, 0.5, 8] as [number, number, number],
    title: "Skills",
    description: "Tech Stack",
    color: "#95e1d3",
    content: {
      skills: ["Vue.js", "Java", "JavaScript", "HTML/CSS", "React", "Node.js"],
    },
  },
  {
    position: [8, 0.5, 8] as [number, number, number],
    title: "Contact",
    description: "Get in Touch",
    color: "#f38181",
    content: {
      github: "github.com/dnclou6",
      linkedin: "linkedin.com/in/dnclou6",
      location: "Hà Nội, Vietnam",
    },
  },
]

function ContentBox({ position, title, description, color, content }: (typeof contentData)[0]) {
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  return (
    <RigidBody type="fixed" colliders="cuboid" position={position}>
      <group>
        {/* Box */}
        <mesh
          castShadow
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onClick={() => setClicked(!clicked)}
        >
          <boxGeometry args={[3, hovered ? 2.5 : 2, 3]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 0.5 : 0.2}
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>

        {/* Title Text */}
        <Text position={[0, hovered ? 1.5 : 1.2, 1.51]} fontSize={0.3} color="white" anchorX="center" anchorY="middle">
          {title}
        </Text>

        {/* Description Text */}
        <Text position={[0, hovered ? 1.1 : 0.8, 1.51]} fontSize={0.15} color="white" anchorX="center" anchorY="middle">
          {description}
        </Text>

        {/* HTML Content Card */}
        {clicked && (
          <Html position={[0, 3, 0]} center distanceFactor={8}>
            <Card className="w-80 bg-background/95 backdrop-blur">
              <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {title === "About Me" && (
                  <div className="space-y-2">
                    <p className="text-sm">
                      <strong>Name:</strong> {content.name}
                    </p>
                    <p className="text-sm">
                      <strong>Location:</strong> {content.location}
                    </p>
                    <p className="text-sm">
                      <strong>LinkedIn:</strong> {content.linkedin}
                    </p>
                    <p className="text-sm text-muted-foreground">{content.bio}</p>
                  </div>
                )}
                {title === "Projects" && (
                  <div className="space-y-2">
                    {content.projects?.map((project, i) => (
                      <Badge key={i} variant="secondary" className="mr-2">
                        {project}
                      </Badge>
                    ))}
                  </div>
                )}
                {title === "Skills" && (
                  <div className="flex flex-wrap gap-2">
                    {content.skills?.map((skill, i) => (
                      <Badge key={i} variant="outline">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
                {title === "Contact" && (
                  <div className="space-y-2">
                    <p className="text-sm">
                      <strong>GitHub:</strong> {content.github}
                    </p>
                    <p className="text-sm">
                      <strong>LinkedIn:</strong> {content.linkedin}
                    </p>
                    <p className="text-sm">
                      <strong>Location:</strong> {content.location}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </Html>
        )}
      </group>
    </RigidBody>
  )
}

export function ContentBoxes() {
  return (
    <>
      {contentData.map((data, index) => (
        <ContentBox key={index} {...data} />
      ))}
    </>
  )
}
