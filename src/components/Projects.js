import React from 'react';
import { ProjectLinks } from './ui/ProjectLinks';
import { projectData } from '../data/projects';
import { motion } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';

const Projects = () => {
  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div 
          className="absolute top-20 right-20 w-48 h-48 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-2xl"
          animate={{ 
            x: [0, 30, 0],
            y: [0, -30, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-10 left-10 w-32 h-32 bg-gradient-to-r from-pink-500/5 to-orange-500/5 rounded-full blur-xl"
          animate={{ 
            x: [0, -20, 0],
            y: [0, 20, 0],
            scale: [1, 0.8, 1]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
        />
      </div>

      <div className="container">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
            Projects
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {projectData.map((proj, idx) => (
            <motion.div
              key={idx}
              className="group relative rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
              }}
            >
              {/* Floating accent */}
              <motion.div 
                className="absolute -top-3 -right-3 w-6 h-6 bg-gradient-to-r from-primary to-purple-500 rounded-full opacity-70 z-20"
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.7, 0.9, 0.7]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Glow effect on hover */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-primary/5 to-purple-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
                animate={{ 
                  scale: [1, 1.05, 1],
                  opacity: [0, 0.1, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Project Banner Image */}
              <motion.div 
                className="relative w-full h-48 overflow-hidden bg-muted"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                {proj.bannerUrl ? (
                  <img 
                    src={proj.bannerUrl} 
                    alt={proj.title}
                    className="w-full h-full object-fill transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 via-purple-500/20 to-pink-500/20">
                    <span className="text-2xl font-bold tracking-tight text-foreground/80">{proj.title}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>

              {/* Card Content */}
              <div className="relative z-10 p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <motion.h3 
                      className="text-lg font-semibold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent leading-tight"
                      whileHover={{ scale: 1.02 }}
                    >
                      {proj.title}
                    </motion.h3>
                    {proj.subtitle && (
                      <p className="mt-1.5 text-xs text-muted-foreground">{proj.subtitle}</p>
                    )}
                    {proj.period && (
                      <p className="mt-1.5 text-xs text-muted-foreground">
                        <strong>Period:</strong> {proj.period}
                      </p>
                    )}
                  </div>
                  <Dialog.Root>
                    <Dialog.Trigger asChild>
                      <motion.button 
                        className="inline-flex h-8 items-center rounded-md border border-border/50 px-3 text-xs whitespace-nowrap bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20 text-foreground transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring hover:scale-105"
                        aria-label={`View details for ${proj.title}`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Details
                      </motion.button>
                    </Dialog.Trigger>
                    <Dialog.Portal>
                      <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
                      <Dialog.Content className="fixed left-1/2 top-1/2 w-[90vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border/50 bg-card/95 backdrop-blur-md p-6 shadow-2xl focus:outline-none max-h-[90vh] overflow-y-auto">
                        {/* Modal Banner Image */}
                        {proj.bannerUrl && (
                          <div className="mb-4 -mx-6 -mt-6">
                            <img 
                              src={proj.bannerUrl} 
                              alt={proj.title}
                              className="w-full h-60 object-fill rounded-t-xl"
                              loading="lazy"
                            />
                          </div>
                        )}

                        <Dialog.Title className="text-lg font-semibold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                          {proj.title}
                        </Dialog.Title>
                        {proj.subtitle && (
                          <Dialog.Description className="text-sm text-muted-foreground mt-1">
                            {proj.subtitle}
                          </Dialog.Description>
                        )}
                        {proj.period && (
                          <Dialog.Description className="text-sm text-muted-foreground mt-1">
                            {proj.period}
                          </Dialog.Description>
                        )}
                        <ul className="mt-4 list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                          {proj.bullets.map((b, i) => (
                            <motion.li 
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 }}
                            >
                              {b}
                            </motion.li>
                          ))}
                        </ul>
                        {proj.tags && (
                          <div className="flex flex-wrap gap-2 mt-4 mb-4">
                            {proj.tags.map((t, i) => (
                              <motion.span 
                                key={i} 
                                className="inline-flex items-center rounded-md border border-border/50 px-2 py-1 text-xs text-muted-foreground bg-gradient-to-r from-muted/30 to-muted/50"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.05 }}
                              >
                                {t}
                              </motion.span>
                            ))}
                          </div>
                        )}
                        <ProjectLinks 
                          links={proj.links} 
                          size="md" 
                          className="pt-2"
                        />
                        <Dialog.Close asChild>
                          <motion.button 
                            className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-md border border-border/50 hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-300"
                            aria-label="Close dialog"
                            whileHover={{ scale: 1.1, rotate: 90 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            ×
                          </motion.button>
                        </Dialog.Close>
                      </Dialog.Content>
                    </Dialog.Portal>
                  </Dialog.Root>
                </div>
                
                <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-muted-foreground">
                  {proj.bullets.slice(0, 2).map((b, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (idx * 0.1) + (i * 0.1) }}
                      className="line-clamp-2"
                    >
                      {b}
                    </motion.li>
                  ))}
                </ul>
                
                {proj.tags && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {proj.tags.slice(0, 4).map((t, i) => (
                      <motion.span 
                        key={i} 
                        className="inline-flex items-center rounded-md border border-border/50 px-2 py-0.5 text-[10px] text-muted-foreground bg-gradient-to-r from-muted/30 to-muted/50"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: (idx * 0.1) + (i * 0.05) }}
                        whileHover={{ scale: 1.05 }}
                      >
                        {t}
                      </motion.span>
                    ))}
                    {proj.tags.length > 4 && (
                      <motion.span 
                        className="inline-flex items-center rounded-md border border-border/50 px-2 py-0.5 text-[10px] text-muted-foreground"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 + 0.2 }}
                      >
                        +{proj.tags.length - 4}
                      </motion.span>
                    )}
                  </div>
                )}
                
                <ProjectLinks 
                  links={proj.links} 
                  size="sm" 
                  className="mt-4"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
