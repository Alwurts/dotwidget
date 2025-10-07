import { Button } from "./button";
import { Card } from "./card";
import { Col } from "./col";
import { DatePicker } from "./datepicker";
import { Divider } from "./divider";
import { Form } from "./form";
import { Row } from "./row";
import { Spacer } from "./spacer";
import { Text } from "./text";
import { Box } from "./box";
import { Icon } from "./icon";
import { Title } from "./title";
import { Image } from "./image";
import { Caption } from "./caption";
import { Select } from "./select";

const WidgetComponents = {
	Button,
	Card,
	Col,
	Row,
	Form,
	Text,
	DatePicker,
	Spacer,
	Divider,
	Box,
	Icon,
	Title,
	Image,
	Caption,
	Select,
};

// Export for JSX parser compatibility
export default WidgetComponents;

// Export component map for JSON widget renderer
export { WidgetComponents };
