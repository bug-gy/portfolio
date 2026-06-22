export const PLACEHOLDER = {
  name: 'Alex Chen',
  title: 'Computer Engineering Student',
  tagline: 'Building at the intersection of hardware, software, and creativity',
  email: 'alex.chen@university.edu',
  phone: '+1 (555) 000-0000',
  location: 'San Francisco, CA',
  bio: 'Computer Engineering senior passionate about embedded systems, robotics, and 3D printing. I love bridging the gap between hardware and software — from designing PCBs and writing firmware to building full-stack applications. When I\'m not debugging code or soldering prototypes, you\'ll find me exploring maker communities and contributing to open-source hardware projects.',
  profileImage: '/images/placeholder-profile.jpg',
  resumeFilename: 'Alex_Chen_Resume.pdf',
  socials: [
    { platform: 'GitHub', url: 'https://github.com/placeholder', icon: 'FaGithub' },
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/placeholder', icon: 'FaLinkedin' },
    { platform: 'Twitter', url: 'https://twitter.com/placeholder', icon: 'FaTwitter' },
    { platform: 'Email', url: 'mailto:alex.chen@university.edu', icon: 'FaEnvelope' },
  ],
  skills: [
    {
      category: 'Hardware & Embedded',
      items: [
        'C/C++', 'Python', 'Verilog', 'RTOS', 'PCB Design', 'Altium',
        'KiCad', 'FPGA', 'Microcontrollers (STM32, ESP32)', 'I2C/SPI/UART/CAN',
      ],
    },
    {
      category: 'Robotics & Control',
      items: [
        'ROS 2', 'Gazebo/Isaac Sim', 'PID Control', 'SLAM', 'Path Planning',
        'Computer Vision (OpenCV)', 'Sensor Fusion', 'Actuator Control',
      ],
    },
    {
      category: '3D Printing & Fabrication',
      items: [
        'Fusion 360', 'PrusaSlicer/Cura', 'FDM/SLA Printing',
        'Design for Manufacturing', 'CNC Milling', 'Laser Cutting',
      ],
    },
    {
      category: 'Software & Web',
      items: [
        'React/Next.js', 'TypeScript', 'Node.js', 'MongoDB',
        'Docker', 'Git/GitHub Actions', 'Linux', 'Bash Scripting',
      ],
    },
  ],
  interests: [
    'Open-source hardware',
    'DIY robotics',
    'Mechanical keyboards',
    'Retro computing',
    'Amateur radio (HAM)',
    'Maker communities',
    'Hackathons',
    'Tech education',
  ],
  projects: [
    {
      title: 'Autonomous Rover Platform',
      description:
        'Designed and built a 4-wheeled autonomous rover with ROS 2-based navigation, LiDAR SLAM, and computer vision. Features real-time obstacle avoidance, path planning, and a web-based teleoperation interface.',
      technologies: ['ROS 2', 'Python', 'C++', 'LiDAR', 'OpenCV', 'STM32', 'Raspberry Pi'],
      category: 'Robotics',
      link: 'https://github.com/placeholder/rover',
      github: 'https://github.com/placeholder/rover',
      featured: true,
    },
    {
      title: 'Custom 3D-Printed Drone Frame',
      description:
        'Designed a lightweight, modular quadcopter frame optimized for FDM printing. Integrated vibration-dampening mounts, modular arm replacement, and a custom PCB for power distribution.',
      technologies: ['Fusion 360', 'FDM Printing', 'PCB Design', 'KiCad', 'Betaflight'],
      category: '3D Printing',
      link: null,
      github: 'https://github.com/placeholder/drone-frame',
      featured: true,
    },
    {
      title: 'Smart Home Energy Monitor',
      description:
        'An IoT energy monitoring system using ESP32 with current sensors, MQTT for data streaming, and a React dashboard for real-time visualization of power consumption.',
      technologies: ['ESP32', 'C++', 'React', 'MQTT', 'InfluxDB', 'Grafana'],
      category: 'Embedded',
      link: null,
      github: 'https://github.com/placeholder/energy-monitor',
      featured: true,
    },
    {
      title: 'FPGA-based RISC-V Processor',
      description:
        'Implemented a 5-stage pipelined RISC-V RV32I processor on FPGA, complete with hazard detection, forwarding, and a custom assembly toolchain.',
      technologies: ['Verilog', 'Vivado', 'RISC-V', 'FPGA', 'Assembly'],
      category: 'Hardware',
      link: null,
      github: 'https://github.com/placeholder/riscv-core',
      featured: true,
    },
  ],
  experience: [
    {
      company: 'TechCorp Robotics',
      role: 'Embedded Systems Intern',
      duration: 'Jun 2025 - Aug 2025',
      description: [
        'Developed firmware for STM32-based motor controllers using FreeRTOS, reducing response latency by 40%',
        'Designed and fabricated custom PCB for sensor interface board, cutting BOM cost by 35%',
        'Implemented CAN bus communication protocol for multi-motor synchronization',
        'Created automated testing harness in Python for production validation',
      ],
      technologies: ['STM32', 'C++', 'FreeRTOS', 'CAN Bus', 'KiCad', 'Python'],
    },
    {
      company: 'University Robotics Lab',
      role: 'Undergraduate Research Assistant',
      duration: 'Sep 2024 - Present',
      description: [
        'Researching sensor fusion algorithms for autonomous navigation in GPS-denied environments',
        'Built a ROS 2 simulation environment in Gazebo for testing SLAM algorithms',
        'Published a paper on low-cost LiDAR odometry at IEEE ICRA 2025 (co-author)',
        'Mentored 4 freshman students in embedded systems and ROS fundamentals',
      ],
      technologies: ['ROS 2', 'Python', 'Gazebo', 'LiDAR', 'OpenCV', 'MATLAB'],
    },
  ],
  blogPosts: [
    {
      title: 'Building a RISC-V CPU from Scratch: A Student\'s Journey',
      slug: 'building-riscv-cpu-from-scratch',
      excerpt:
        'A deep dive into my experience implementing a 5-stage pipelined RISC-V processor on FPGA — the challenges, breakthroughs, and lessons learned.',
      tags: ['FPGA', 'RISC-V', 'Verilog', 'Hardware'],
      content: `
## Why Build a CPU?

When I first learned about computer architecture, it felt like magic. Instructions flying through pipelines, caches predicting our every move, branch predictors guessing the future. I wanted to peel back the curtain and see how it all works.

## The Plan

I decided to implement a **RV32I** (32-bit integer) RISC-V processor with a classic 5-stage pipeline:

1. **IF** (Instruction Fetch)
2. **ID** (Instruction Decode)
3. **EX** (Execute)
4. **MEM** (Memory Access)
5. **WB** (Write Back)

## Hazards: The Hard Part

The most challenging aspect was handling **data hazards**. When an instruction depends on the result of the previous one, you can't just barrel through. Here's how I handled it:

### Forwarding (Bypassing)

Instead of stalling, I added forwarding paths from the EX/MEM and MEM/WB pipeline registers back to the ALU inputs.

### Load-Use Hazard

Load instructions take two cycles to complete. For these, I had to insert a single stall cycle.

## Testing & Verification

I wrote a suite of assembly test programs covering every instruction, including edge cases like:
- Load immediately followed by use
- Branch delay slots
- Back-to-back ALU operations

## Results

The final design runs at **50 MHz** on a Artix-7 FPGA, passing all 127 RV32I compliance tests.

## What I Learned

Building a CPU from scratch is one of the most rewarding projects you can do as a computer engineering student. It demystifies the core of every computing device and gives you a profound appreciation for the elegance of digital design.
      `,
      published: true,
    },
    {
      title: 'Optimizing FDM Prints: A Hardware Engineer\'s Guide',
      slug: 'optimizing-fdm-prints-hardware-guide',
      excerpt:
        'Practical tips for getting better 3D prints, from bed leveling to advanced extrusion tuning — written from an engineering perspective.',
      tags: ['3D Printing', 'FDM', 'Fabrication'],
      content: `
## The Engineer's Approach to 3D Printing

As hardware engineers, we tend to approach problems systematically. 3D printing is no different — let's treat it as a system with inputs, outputs, and variables to optimize.

## The First Layer: Foundation of Success

The single most important factor in print quality is the first layer. Here's my systematic approach:

### Bed Leveling Protocol

1. Heat everything to operating temperature (thermal expansion matters!)
2. Use a feeler gauge (0.1mm) instead of paper — it's more consistent
3. Check all 5 points (4 corners + center)
4. Use mesh bed leveling if available

### Z-Offset Calibration

Print a single-layer square and measure with calipers. Adjust until you get exactly your layer height.

## Temperature Tuning

I use a **temperature tower** (retraction and cooling towers too). For PLA, I usually land at:
- Nozzle: 210°C (initial layer 215°C)
- Bed: 60°C (initial layer 65°C)

## Advanced Tweaks

### Pressure Advance / Linear Advance

This compensates for the non-instantaneous change in filament pressure. Tune with the built-in pattern generator.

### Input Shaping

If your printer supports Klipper, enable input shaping. It let me increase acceleration from 500mm/s² to 3000mm/s² without ringing.

## Conclusion

Treat your printer like an instrument — calibrate systematically, measure everything, and keep a log. Happy printing!
      `,
      published: true,
    },
  ],
};
