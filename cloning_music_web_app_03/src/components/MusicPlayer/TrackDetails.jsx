import "./music.css"
const TrackDetails = ({ track }) => {
	return (
		<div class="title">
			<img src={track?.coverImage} alt={track?.title}	width="150px" height="150px" />
			<p class="text">{track?.title}</p>
			<p class="text">Song Artiste</p>
		</div>
	);
};

export default TrackDetails;
















// import { Flex, Image, Text } from "@chakra-ui/react";

// const TrackDetails = ({ track }) => {
// 	return (
// 		<Flex align="center" gap={{ base: 2, md: 4 }}>
// 			<Image
// 				src={track?.coverImage}
// 				alt={track?.title}
// 				objectFit="cover"
// 				w={{ base: "2rem", md: "3rem" }}
// 				h={{ base: "2rem", md: "3rem" }}
// 				rounded="lg"
// 			/>
// 			<Flex direction="column" align="flex-start">
// 				<Text
// 					textAlign="left"
// 					fontSize={{ base: "sm", md: "md" }}
// 					noOfLines={1}>
// 					{track?.title}
// 				</Text>
// 			</Flex>
// 		</Flex>
// 	);
// };

// export default TrackDetails;
