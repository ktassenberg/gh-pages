import { Button } from "@mantine/core"
import { Link } from "react-router"
import { IconArrowDown, IconBrandGithub } from "@tabler/icons-react"
import comparison from "./assets/denmap-comparison.jpg"
import coreMap from "./assets/denmap-core-map.png"
import { denMapRepository, publications } from "./portfolio"
import styles from "./DenMapCaseStudy.module.css"

const originalStudy = "https://doi.org/10.3390/jimaging6040019"
const automationStudy = "https://doi.org/" + publications.denmap.doi
const interfaceStudy = "https://doi.org/" + publications.interface.doi

const FigureCredit = ({ number }: { number: number }) => (
  <span className={styles.credit}>
    <a href={originalStudy}>Nenchev et al. (2020), figure {number}</a> ·{" "}
    <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
  </span>
)

const DenMapCaseStudy = () => (
  <article className={styles.study}>
    <header className={styles.hero}>
      <div className={styles.intro}>
        <div>
          <p className={styles.eyebrow}>Software engineering case study</p>
          <h1>DenMap</h1>
          <p className={styles.subtitle}>Mapping how alloys solidify</p>
          <p>
            By the time you cut open a metal casting, the boundary between solid and liquid has
            disappeared. The metal still holds a record of its shape in the spacing of tiny
            branching structures. I built a Python desktop tool that helped researchers read that
            pattern from microscope images.
          </p>
          <div className={styles.actions}>
            <Button
              component="a"
              href={denMapRepository}
              leftSection={<IconBrandGithub size={18} aria-hidden />}
            >
              View source on GitHub
            </Button>
            <Link to="#results">
              See results <IconArrowDown size={17} aria-hidden />
            </Link>
          </div>
        </div>
        <figure>
          <a href={coreMap} aria-label="Open the full sample map at original size">
            <img
              src={coreMap}
              width="821"
              height="710"
              alt="Hundreds of detected centres across a circular alloy sample. The few missed centres lie around the rim."
            />
          </a>
          <figcaption>
            DenMap located 506 cores in this sample. Red crosses mark detections, green circles mark
            manual selections and blue circles show misses.
            <FigureCredit number={10} />
          </figcaption>
        </figure>
      </div>
    </header>

    <div className={styles.story}>
      <section>
        <h2>Hundreds of points to mark by hand</h2>
        <p>
          When a nickel alloy solidifies, it grows branching structures called dendrites. Cut across
          them and each looks a little like a cross. The distance between neighbouring centres, or
          cores, helps materials scientists understand where different elements concentrate and
          where defects might form.
        </p>
        <p>
          To measure that distance, a researcher first had to find and mark each core. In our{" "}
          <a href={originalStudy}>2020 study</a>, we reported that manual counting took around 20 to
          90 minutes per sample, depending on its size and the number of dendrites. Researchers
          repeated that work whenever they changed the alloy composition or casting conditions.
        </p>
      </section>

      <section>
        <h2>My part in DenMap</h2>
        <p>
          At the University of Leicester, Bogdan Nenchev and I developed the first version of DenMap
          together. Rolls-Royce supplied the single-crystal samples for our later automation study.
          I worked on the detection algorithm, built the desktop interface and helped validate the
          results against manual counts.
        </p>
        <p>
          The first version could find cores by looking for a particular cross shape. That worked
          well when the image matched our template. Change the magnification or rotate the sample,
          though, and someone had to adjust the image before running the analysis. I wanted
          researchers to be able to load a new image and inspect the results without having to write
          code or prepare the image by hand.
        </p>
      </section>

      <section>
        <h2>Building a template from each image</h2>
        <p>
          The key change was to build a fresh template for each image. First, the software filters
          out broad variations in brightness and fine image noise. It then separates likely cores
          from the background and traces their outlines. Those outlines give DenMap the angle and
          size of the cross to look for.
        </p>
        <p>
          I used OpenCV’s normalised cross-correlation to slide that template across the image and
          score how closely each patch matched. A small side branch can look remarkably like a core.
          To catch those false matches, DenMap checks the distances between candidates and removes
          points that are unusually close together.
        </p>
        <figure>
          <a href={comparison} aria-label="Open the microscopy comparison at original size">
            <img
              src={comparison}
              width="1891"
              height="799"
              loading="lazy"
              alt="A grey microscope image of tilted, cross-shaped dendrites on the left and the same field with their centres marked on the right."
            />
          </a>
          <figcaption>
            An early test with a rotated sample. Most crosses line up with the manual marks. The
            purple circle near the middle of the right panel shows a false match.
            <FigureCredit number={11} />
          </figcaption>
        </figure>
        <p>
          The interface makes mistakes easier to investigate. If the filter merges two cores, a
          researcher can inspect the intermediate image, adjust the threshold and rerun the
          analysis. If the software misses a single core at the edge, they can add it directly to
          the map.
        </p>
      </section>

      <section id="results">
        <h2>How well did it work?</h2>
        <p>
          In our <a href={automationStudy}>2021 automation study</a>, we compared DenMap’s
          detections with manual counts on two nickel alloys, CMSX-4 and CMSX-10. We tested images
          from optical microscopes, scanning electron microscopes and computed tomography scans.
        </p>
        <dl className={styles.results}>
          <div>
            <dt>Core detection accuracy</dt>
            <dd>Over 97%</dd>
          </div>
          <div>
            <dt>Pixels in a stitched image measuring 20,000&nbsp;×&nbsp;20,000</dt>
            <dd>400 million</dd>
          </div>
          <div>
            <dt>Processing time at that size</dt>
            <dd>Within 10 min</dd>
          </div>
        </dl>
        <p>
          The timing applies to the large stitched images in that study. The manual counting
          estimates came from samples of varying sizes, so the two timings don’t give a
          like-for-like speed comparison.
        </p>
      </section>

      <section>
        <h2>What two slices of metal revealed</h2>
        <p>
          A single average spacing can hide differences between the centre of a casting and its rim.
          By keeping the coordinates of every core, we could ask where the gaps between dendrites
          widened or narrowed.
        </p>
        <p>
          In a <a href={interfaceStudy}>study led by Joel Strickland</a>, we examined two
          cross-sections from opposite ends of a CMSX-10 bar. I optimised the software for the
          study. DenMap supplied the core positions, and a separate analysis measured the spacing
          between neighbours across each section.
        </p>
        <p>
          Joel related those changes in spacing to the curvature of the boundary where the metal had
          frozen. Bogdan used that relationship to reconstruct the boundary in three dimensions. The
          reconstruction suggested that the boundary had been more stable near the cooled base of
          the bar and more curved towards the top. We could see that difference because DenMap
          preserved the position of each core.
        </p>
      </section>
    </div>
  </article>
)

export default DenMapCaseStudy
