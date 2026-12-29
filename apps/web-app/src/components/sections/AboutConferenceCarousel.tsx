import Image from 'next/image'
import * as React from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import imageLoader from '@/constant/images'

const photos = [
    {
        src: 'about/IMG_20251211_235935998_HDR_PCT.jpg?updatedAt=1798305264457',
        orientation: 'portrait',
        title: 'Beast Kingdom Iron Man',
        description:
            'I took this photo at the Beast Kingdom display in a Taiwan Taoyuan International airport, wearing the event hoodie.',
        alt: 'Conference attendee wearing the event hoodie beside an Iron Man figure at a Beast Kingdom display in a Taiwan Taoyuan International airport.',
    },
    {
        src: 'about/IMG_20251210_170618864_HDR_PCT.jpg?updatedAt=1798305261080',
        orientation: 'portrait',
        title: 'Tokyo after dark',
        description:
            'Office towers and street lights frame a quiet Tokyo night.',
        alt: 'A Tokyo street at night between illuminated office towers.',
    },
    {
        src: 'about/IMG_20251210_170509323_HDR_PCT.jpg?updatedAt=1798305256477',
        orientation: 'portrait',
        title: 'Toranomon Hills canopy',
        description:
            'The geometric canopy over Toranomon Hills, glowing after dark.',
        alt: 'The illuminated geometric canopy of Toranomon Hills at night.',
    },
    {
        src: 'about/IMG_20251210_170215088_HDR_PCT.jpeg?updatedAt=1798305253822',
        orientation: 'portrait',
        title: 'Under the illuminated sculpture',
        description:
            'A conference-night portrait beneath an illuminated sculpture at Toranomon Hills.',
        alt: 'Conference attendee standing beneath an illuminated sculpture at Toranomon Hills in Tokyo.',
    },
    {
        src: 'about/IMG_20251210_004735074_HDR_PCT.jpg?updatedAt=1798305249000',
        orientation: 'portrait',
        title: 'Tokyo Tower at night',
        description:
            'Tokyo Tower rising above the streets on a night in the city.',
        alt: 'Tokyo Tower illuminated above a city street at night.',
    },
    {
        src: 'about/IMG_20251208_163058742_HDR_PCT.jpg?updatedAt=1798305245830',
        orientation: 'portrait',
        title: 'At the summit',
        description:
            'A summit break with the Linux mascot beside the AI.dev Open Source Data & AI Summit sign.',
        alt: 'Conference attendee with a Linux mascot at Open Source Summit Japan 2025, at Toranomon Hills Mori Tower in Tokyo.',
    },
    {
        src: 'about/IMG_20251208_085030400_HDR_PCT.jpg?updatedAt=1798305232731',
        orientation: 'portrait',
        title: 'Summit credentials',
        description:
            'An Open Source Summit Japan attendee badge and event lanyard.',
        alt: 'Open Source Summit Japan attendee badge and event lanyard.',
    },
]

const eventName = 'Open Source Summit Japan 2025'
const eventLocation = 'Toranomon Hills Mori Tower · Tokyo, Japan'

export const AboutConferenceCarousel = (): React.ReactElement => {
    const [activeIndex, setActiveIndex] = React.useState(0)
    const [isFullscreenOpen, setIsFullscreenOpen] = React.useState(false)
    const prefersReducedMotion = useReducedMotion()
    const pointerStartX = React.useRef<number | null>(null)
    const didSwipe = React.useRef(false)
    const fullscreenCloseButtonRef = React.useRef<HTMLButtonElement>(null)

    React.useEffect(() => {
        if (!isFullscreenOpen) {
            return
        }

        const previouslyFocusedElement = document.activeElement
        const previousBodyOverflow = document.body.style.overflow
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault()
                setIsFullscreenOpen(false)
            }
        }

        document.body.style.overflow = 'hidden'
        document.addEventListener('keydown', handleKeyDown)
        fullscreenCloseButtonRef.current?.focus()

        return () => {
            document.body.style.overflow = previousBodyOverflow
            document.removeEventListener('keydown', handleKeyDown)

            if (previouslyFocusedElement instanceof HTMLElement) {
                previouslyFocusedElement.focus()
            }
        }
    }, [isFullscreenOpen])

    const move = React.useCallback((direction: number) => {
        setActiveIndex(
            (current) => (current + direction + photos.length) % photos.length
        )
    }, [])

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault()
            move(-1)
        } else if (event.key === 'ArrowRight') {
            event.preventDefault()
            move(1)
        }
    }

    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
        if (event.pointerType === 'mouse' && event.button !== 0) {
            return
        }

        pointerStartX.current = event.clientX
        didSwipe.current = false
    }

    const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
        if (pointerStartX.current === null) {
            return
        }

        const distance = event.clientX - pointerStartX.current
        pointerStartX.current = null

        if (Math.abs(distance) >= 48) {
            didSwipe.current = true
            move(distance < 0 ? 1 : -1)
        }
    }

    const activePhoto = photos[activeIndex]

    return (
        <section
            className="col-span-full"
            aria-labelledby="about-conference-title"
        >
            <div className="mb-5 max-w-2xl">
                <p className="text-label-large uppercase tracking-[0.14em] text-primary">
                    Community
                </p>
                <h2
                    id="about-conference-title"
                    className="mt-2 text-headline-small font-medium text-on-surface"
                >
                    Open source, in person
                </h2>
                <p className="mt-3 text-body-large text-on-surface-variant">
                    A few scenes from the places and people that make tech
                    conferences memorable.
                </p>
            </div>

            <div
                role="region"
                aria-label="Conference photos"
                aria-roledescription="carousel"
                tabIndex={0}
                onKeyDown={handleKeyDown}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={() => {
                    pointerStartX.current = null
                }}
                className="touch-pan-y outline-none focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-primary"
            >
                <div className="relative isolate mx-auto h-[min(126vw,74vh,44rem)] w-full max-w-6xl overflow-hidden rounded-[2rem] bg-surface-container-low/20">
                    {photos.map((photo, index) => {
                        const distance =
                            (index - activeIndex + photos.length) %
                            photos.length
                        const offset =
                            distance > Math.floor(photos.length / 2)
                                ? distance - photos.length
                                : distance
                        const isActive = offset === 0

                        return (
                            <motion.button
                                key={photo.src}
                                type="button"
                                disabled={!isActive}
                                aria-label={`Open photo ${index + 1} of ${photos.length} full screen: ${photo.title}. ${photo.alt}`}
                                aria-hidden={!isActive}
                                aria-current={isActive ? 'true' : undefined}
                                title="Open photo full screen"
                                onClick={(event) => {
                                    if (didSwipe.current && event.detail > 0) {
                                        didSwipe.current = false
                                        return
                                    }

                                    didSwipe.current = false
                                    setActiveIndex(index)
                                    setIsFullscreenOpen(true)
                                }}
                                initial={false}
                                animate={{
                                    x: `${-50 + offset * 85}%`,
                                    y: '-50%',
                                    scale: isActive ? 1 : 0.82,
                                    opacity: isActive ? 1 : 0.48,
                                    filter: isActive
                                        ? 'blur(0px) grayscale(0%)'
                                        : 'blur(4px) grayscale(100%)',
                                }}
                                transition={{
                                    duration: prefersReducedMotion ? 0 : 0.45,
                                    ease: 'easeInOut',
                                }}
                                tabIndex={isActive ? 0 : -1}
                                className={`absolute left-1/2 top-1/2 w-[min(48vw,calc(100%_-_5rem),30vh,16rem)] overflow-hidden rounded-2xl bg-surface-container-low shadow-elevation-2 focus-visible:z-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                                    isActive ? '' : 'pointer-events-none'
                                }`}
                                style={{
                                    zIndex: isActive ? 20 : 10,
                                    aspectRatio:
                                        photo.orientation === 'landscape'
                                            ? '16 / 9'
                                            : '9 / 16',
                                }}
                            >
                                <Image
                                    loader={imageLoader}
                                    src={photo.src}
                                    alt=""
                                    fill
                                    sizes="(max-width: 640px) 48vw, 256px"
                                    quality={75}
                                    loading="lazy"
                                    className="object-cover"
                                />
                            </motion.button>
                        )
                    })}
                    <button
                        type="button"
                        aria-label="Previous photo"
                        onClick={() => move(-1)}
                        className="absolute top-1/2 z-30 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-label-large text-on-surface shadow-elevation-2 transition-colors hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        style={{
                            left: 'calc(50% - min(24vw, calc(50% - 2.5rem), 15vh, 8rem) - 2.75rem)',
                        }}
                    >
                        <span aria-hidden="true">&larr;</span>
                    </button>
                    <button
                        type="button"
                        aria-label="Next photo"
                        onClick={() => move(1)}
                        className="absolute top-1/2 z-30 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-label-large text-on-surface shadow-elevation-2 transition-colors hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        style={{
                            left: 'calc(50% + min(24vw, calc(50% - 2.5rem), 15vh, 8rem) + 0.25rem)',
                        }}
                    >
                        <span aria-hidden="true">&rarr;</span>
                    </button>
                </div>

                <div
                    aria-live="polite"
                    aria-atomic="true"
                    className="mx-auto mt-5 max-w-lg rounded-2xl border border-outline-variant/60 bg-surface-container-low/75 px-4 py-3 text-center shadow-elevation-1 backdrop-blur-md"
                >
                    <p className="text-label-small uppercase tracking-[0.12em] text-primary">
                        {eventName}
                    </p>
                    <h3 className="mt-1 text-title-medium font-medium text-on-surface">
                        {activePhoto.title}
                    </h3>
                    <p className="mt-2 text-body-small text-on-surface-variant">
                        {activePhoto.description}
                    </p>
                    <p className="mt-2 text-label-small text-on-surface">
                        {eventLocation}
                    </p>
                </div>

                <div className="mx-auto mt-3 max-w-sm">
                    <p
                        className="text-center text-label-small text-on-surface-variant"
                        aria-live="polite"
                    >
                        <span className="font-medium text-on-surface">
                            {activePhoto.title}
                        </span>
                        <span aria-hidden="true"> · </span>
                        {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(photos.length).padStart(2, '0')}
                    </p>
                </div>

                <div
                    className="mt-4 flex justify-center gap-2"
                    role="group"
                    aria-label="Choose a conference photo"
                >
                    {photos.map((photo, index) => (
                        <button
                            key={photo.src}
                            type="button"
                            aria-label={`Go to photo ${index + 1} of ${photos.length}: ${photo.title}`}
                            aria-pressed={index === activeIndex}
                            onClick={() => setActiveIndex(index)}
                            className="flex size-8 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                            <span
                                className={`h-2 rounded-full transition-all duration-200 ${
                                    index === activeIndex
                                        ? 'w-6 bg-primary'
                                        : 'w-2 bg-outline'
                                }`}
                            />
                        </button>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {isFullscreenOpen && (
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={`Full screen photo: ${activePhoto.title}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                            duration: prefersReducedMotion ? 0 : 0.2,
                        }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-md"
                        onClick={(event) => {
                            if (event.target === event.currentTarget) {
                                setIsFullscreenOpen(false)
                            }
                        }}
                        onKeyDown={(event) => {
                            if (event.key === 'Tab') {
                                event.preventDefault()
                                fullscreenCloseButtonRef.current?.focus()
                            }
                        }}
                    >
                        <button
                            ref={fullscreenCloseButtonRef}
                            type="button"
                            aria-label="Close full screen photo"
                            onClick={() => setIsFullscreenOpen(false)}
                            className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            <span aria-hidden="true">&times;</span>
                        </button>
                        <motion.div
                            initial={{
                                scale: prefersReducedMotion ? 1 : 0.55,
                                opacity: prefersReducedMotion ? 1 : 0,
                            }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{
                                scale: prefersReducedMotion ? 1 : 0.55,
                                opacity: 0,
                            }}
                            transition={
                                prefersReducedMotion
                                    ? { duration: 0 }
                                    : {
                                          type: 'spring',
                                          stiffness: 260,
                                          damping: 28,
                                      }
                            }
                            className="relative h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)]"
                        >
                            <Image
                                loader={imageLoader}
                                src={activePhoto.src}
                                alt={activePhoto.alt}
                                fill
                                sizes="100vw"
                                quality={75}
                                className="object-contain"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}
